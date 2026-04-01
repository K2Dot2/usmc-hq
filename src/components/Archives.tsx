import './Archives.css';

const FILING_SYSTEM_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663498604547/Y9BXE8GRYJtfGjQuK9yK2Q/usmc-hq-filing-system-ajxGg3Rm9mMfSsRikFrPxJ.webp';

const archiveCategories = [
  {
    title: 'Historical Records',
    description: 'Official USMC [1940s] documentation and historical archives.',
  },
  {
    title: 'Operations Log',
    description: 'Classified operational records and mission debriefings.',
  },
  {
    title: 'Personnel Files',
    description: 'Service records and commendations for all Marines.',
  },
  {
    title: 'Training Manuals',
    description: 'Field manuals and standard operating procedures.',
  },
];

export default function Archives() {
  return (
    <section id="archives" className="archives">
      <div className="container">
        <div className="archives-header">
          <span className="stamp">★ CLASSIFIED ★</span>
          <h2>Archives</h2>
          <div className="divider"></div>
          <p>Historical records and official documentation</p>
        </div>

        {/* Filing System Banner */}
        <div className="filing-banner" style={{ backgroundImage: `url(${FILING_SYSTEM_BG})` }}>
          <div className="filing-overlay"></div>
          <div className="filing-text">
            <p>★ OFFICIAL RECORDS ★</p>
          </div>
        </div>

        <div className="archives-grid">
          {archiveCategories.map((category, i) => (
            <div key={i} className="archive-card">
              <div className="archive-icon">📋</div>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <div className="archive-footer">
                <span>Coming Soon</span>
              </div>
            </div>
          ))}
        </div>

        <div className="archives-note">
          <p>
            <strong>Note:</strong> Archives are being compiled and organized. Check back regularly for updates on historical records, operations logs, and personnel files.
          </p>
        </div>
      </div>
    </section>
  );
}
