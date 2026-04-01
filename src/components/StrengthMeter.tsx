import { useEffect, useState } from 'react';
import './StrengthMeter.css';

const ROBLOX_GROUP_ID = 35994504;

interface GroupData {
  memberCount: number | null;
  loading: boolean;
  error: boolean;
}

export default function StrengthMeter() {
  const [groupData, setGroupData] = useState<GroupData>({
    memberCount: null,
    loading: true,
    error: false,
  });
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    const fetchGroupData = async () => {
      const endpoints = [
        `https://groups.roblox.com/v1/groups/${ROBLOX_GROUP_ID}`,
        `https://corsproxy.io/?https://groups.roblox.com/v1/groups/${ROBLOX_GROUP_ID}`,
      ];

      for (const url of endpoints) {
        try {
          const response = await fetch(url);
          if (!response.ok) continue;
          const data = await response.json();
          const count = data.memberCount ?? data.group?.memberCount ?? null;
          if (count !== null) {
            setGroupData({
              memberCount: count,
              loading: false,
              error: false,
            });
            return;
          }
        } catch {
          continue;
        }
      }

      setGroupData({
        memberCount: null,
        loading: false,
        error: true,
      });
    };

    fetchGroupData();
  }, []);

  // Animate count up
  useEffect(() => {
    if (groupData.memberCount === null) return;
    const target = groupData.memberCount;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setDisplayCount(target);
        clearInterval(interval);
      } else {
        setDisplayCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, [groupData.memberCount]);

  return (
    <section className="strength-meter">
      <div className="container">
        <div className="strength-header">
          <h2>Total Personnel Strength</h2>
          <p className="strength-subtitle">Live count from Roblox Group</p>
        </div>

        <div className="strength-display">
          {groupData.loading && (
            <div className="strength-loading">
              <p>⟳ Contacting HQ...</p>
            </div>
          )}

          {!groupData.loading && !groupData.error && groupData.memberCount !== null && (
            <div className="strength-content">
              <div className="strength-number">
                {displayCount.toLocaleString()}
              </div>
              <div className="strength-label">Active Marines</div>
              <div className="strength-bar">
                <div className="strength-fill" style={{ width: `${Math.min((displayCount / 1000) * 100, 100)}%` }}></div>
              </div>
              <p className="strength-note">Operational Readiness: 100%</p>
            </div>
          )}

          {groupData.error && (
            <div className="strength-error">
              <p>⚠ Transmission Interrupted</p>
              <p>Visit the <a href="https://www.roblox.com/groups/35994504" target="_blank" rel="noopener noreferrer">Roblox Group</a> for current strength.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
