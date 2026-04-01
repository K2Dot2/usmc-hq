import { useEffect, useRef, useState } from 'react';
import './CommandStructure.css';

const COMMAND_TABLE_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663498604547/Y9BXE8GRYJtfGjQuK9yK2Q/usmc-hq-command-table-AX8GRLeUd5E9BYfW86H7H3.webp';

const branches = [
  {
    id: 'mcrc',
    name: 'Marine Corps Recruiting Command',
    callsign: 'MCRC',
    role: 'Entry Point',
    description: 'The gateway for all new recruits. Processing, screening, and initial training coordination.',
    icon: '★',
    color: 'var(--crimson)',
  },
  {
    id: '1stdiv',
    name: '1st Marine Division',
    callsign: 'BLUE DIAMOND',
    role: 'Ground Combat',
    description: 'Primary ground combat force. Infantry, armor, and artillery operations across all theaters.',
    icon: '⚔',
    color: 'var(--brass)',
  },
  {
    id: 'aviation',
    name: 'Marine Corps Aviation Wing',
    callsign: 'IRON WING',
    role: 'Air Support',
    description: 'Aerial operations, close air support, and pilot training programs.',
    icon: '✈',
    color: 'var(--khaki)',
  },
  {
    id: 'drill',
    name: 'The Marine Drill Team',
    callsign: 'SILENT DRILL',
    role: 'Ceremonial',
    description: 'Elite ceremonial unit. Precision drill, color guard, and official functions.',
    icon: '✦',
    color: 'var(--sepia-mid)',
  },
];

export default function CommandStructure() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = cardRefs.current.map((ref, i) => {
      if (!ref) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleCards((prev) => {
                const next = new Set(Array.from(prev));
                next.add(i);
                return next;
              });
            }, i * 100);
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(ref);
      return observer;
    });
    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  return (
    <section id="command" className="command-structure">
      <div className="container">
        <div className="command-header">
          <span className="stamp">★ ORGANIZATION ★</span>
          <h2>Organization of the Corps</h2>
          <div className="divider"></div>
          <p>Four specialized branches operating under unified command</p>
        </div>

        {/* Command Table Banner */}
        <div className="command-table-banner" style={{ backgroundImage: `url(${COMMAND_TABLE_BG})` }}>
          <div className="command-table-overlay"></div>
          <div className="command-table-text">
            <p>★ COMMAND CENTER ★</p>
          </div>
        </div>

        {/* Branches Grid */}
        <div className="branches-grid">
          {branches.map((branch, i) => (
            <div
              key={branch.id}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="branch-card"
              style={{
                opacity: visibleCards.has(i) ? 1 : 0,
                transform: visibleCards.has(i) ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.5s ease',
              }}
            >
              <div className="branch-icon" style={{ color: branch.color }}>
                {branch.icon}
              </div>
              <div className="branch-callsign" style={{ borderColor: branch.color, color: branch.color }}>
                {branch.callsign}
              </div>
              <h3>{branch.name}</h3>
              <p className="branch-role">{branch.role}</p>
              <p className="branch-description">{branch.description}</p>
              <div className="branch-footer" style={{ borderTopColor: branch.color }}>
                <span style={{ color: branch.color }}>▶</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
