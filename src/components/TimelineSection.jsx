const BADGE_STYLES = {
  orange: undefined,
  cyan: {
    background: 'rgba(6, 182, 212, 0.1)',
    color: 'var(--c-accent)',
    borderColor: 'rgba(6, 182, 212, 0.2)',
  },
  purple: {
    background: 'rgba(139, 92, 246, 0.1)',
    color: 'var(--c-secondary)',
    borderColor: 'rgba(139, 92, 246, 0.2)',
  },
};

export default function TimelineSection({ id, sectionClass, subtitle, title, items }) {
  return (
    <section id={id} className={sectionClass}>
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">{subtitle}</span>
          <h2 className="section-title">{title}</h2>
          <div className="title-underline" />
        </div>

        <div className="timeline-container">
          {items.map((item) => (
            <div className="timeline-item" key={`${item.title}-${item.date}`}>
              <div className={`timeline-marker ${item.marker}`}>
                <span className="marker-inner" />
              </div>
              <div className="timeline-content glass-card">
                {item.badge ? (
                  <div className="exp-header-row">
                    <span className="timeline-date">{item.date}</span>
                    <span
                      className={`project-badge${item.badge.variant === 'orange' ? ' bg-aws-orange' : ''}`}
                      style={BADGE_STYLES[item.badge.variant]}
                    >
                      {item.badge.text}
                    </span>
                  </div>
                ) : (
                  <span className="timeline-date">{item.date}</span>
                )}

                <h3>{item.title}</h3>
                <h4 className={item.accent}>{item.organization}</h4>
                <p className="school-label">{item.meta}</p>

                {item.highlights && (
                  <ul className="features-list" style={{ marginTop: '12px' }}>
                    {item.highlights.map((highlight) => (
                      <li key={highlight.label}>
                        <strong>{highlight.label}</strong>: {highlight.text}
                      </li>
                    ))}
                  </ul>
                )}

                {item.scoreLabel && (
                  <div className="timeline-gpa">
                    {item.scoreLabel}{' '}
                    <span className={`gpa-badge ${item.accent}`}>{item.scoreValue}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
