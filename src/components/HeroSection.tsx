import { useEffect, useState } from 'react';
import './HeroSection.css';

const HERO_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663498604547/Y9BXE8GRYJtfGjQuK9yK2Q/usmc-hq-hero-war-room-m67DnTatP5XGcyCoiscud7.webp';

export default function HeroSection() {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    const text = 'HEADQUARTERS';
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="hero-section" style={{ backgroundImage: `url(${HERO_BG})` }}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-header">
          <span className="hero-stamp">★ CLASSIFIED ★</span>
          <h1 className="hero-title">
            {displayedText}
            <span className="cursor">|</span>
          </h1>
          <p className="hero-subtitle">United States Marine Corps [1940s]</p>
          <div className="divider"></div>
          <p className="hero-description">
            The command center for all USMC operations. Four divisions united under one banner.
            Semper Fidelis.
          </p>
        </div>

        <div className="hero-ctas">
          <a href="https://www.roblox.com/groups/35994504" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            ★ Join Roblox Group ★
          </a>
          <a href="https://discord.gg/xG2QFpNY3" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            ⚡ Discord Server
          </a>
        </div>
      </div>
    </section>
  );
}
