import './RecruitmentHub.css';

const steps = [
  {
    number: '1',
    title: 'Join Discord',
    description: 'Connect with the command. Get verified and receive your assignment orders.',
    icon: '⚡',
  },
  {
    number: '2',
    title: 'Join Roblox Group',
    description: 'Report to the 1st Marine Division. Complete your group application and await approval.',
    icon: '★',
  },
  {
    number: '3',
    title: 'Attend Parris Island',
    description: 'Boot camp training. Complete basic training and receive your MOS assignment.',
    icon: '⚔',
  },
];

export default function RecruitmentHub() {
  return (
    <section id="enlist" className="recruitment-hub">
      <div className="container">
        <div className="recruitment-header">
          <h2>Recruitment Hub</h2>
          <p className="recruitment-subtitle">The Path to Service</p>
          <div className="divider"></div>
          <p className="recruitment-description">
            Three simple steps to join the ranks of the United States Marine Corps [1940s]
          </p>
        </div>

        <div className="enlistment-steps">
          {steps.map((step, i) => (
            <div key={i} className="step">
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {i < steps.length - 1 && <div className="step-arrow">↓</div>}
            </div>
          ))}
        </div>

        <div className="recruitment-ctas">
          <div className="recruitment-card">
            <h3>Ready to Serve?</h3>
            <p>Take the first step. Join our Discord and connect with command.</p>
            <a href="https://discord.gg/xG2QFpNY3" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              ⚡ Discord Enlistment
            </a>
          </div>

          <div className="recruitment-card">
            <h3>Already in Discord?</h3>
            <p>Join the Roblox group and complete your assignment to the 1st Marine Division.</p>
            <a href="https://www.roblox.com/groups/35994504" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              ★ Roblox Group
            </a>
          </div>
        </div>

        <div className="recruitment-info">
          <div className="info-box">
            <span className="info-icon">ℹ</span>
            <p>
              <strong>Semper Fidelis:</strong> Always Faithful. The Marine Corps motto. Every Marine who enlists commits to the highest standards of discipline, honor, and service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
