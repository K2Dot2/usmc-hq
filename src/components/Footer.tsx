import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Headquarters</h4>
            <p>United States Marine Corps [1940s]</p>
            <p className="footer-motto">Semper Fidelis</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#hero">HQ</a></li>
              <li><a href="#command">Command Structure</a></li>
              <li><a href="#enlist">Enlistment</a></li>
              <li><a href="#archives">Archives</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Connect</h4>
            <ul>
              <li><a href="https://www.roblox.com/groups/35994504" target="_blank" rel="noopener noreferrer">Roblox Group</a></li>
              <li><a href="https://discord.gg/xG2QFpNY3" target="_blank" rel="noopener noreferrer">Discord Server</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>© {currentYear} USMC [1940s] Headquarters · Roblox Group</p>
          <p className="footer-disclaimer">This is a fan-made Roblox group website. Not affiliated with the U.S. Marine Corps.</p>
        </div>
      </div>
    </footer>
  );
}
