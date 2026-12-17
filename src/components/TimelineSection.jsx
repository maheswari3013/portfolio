import { useEffect, useState } from 'react';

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
  const [previewItem, setPreviewItem] = useState(null);

  useEffect(() => {
    if (!previewItem) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewItem]);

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

                {item.certificateUrl && (
                  <div className="cert-action-row">
                    <button
                      type="button"
                      className="project-btn btn-secondary-outline cert-preview-btn"
                      onClick={() => setPreviewItem(item)}
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16">
                        <path
                          fill="currentColor"
                          d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                        />
                      </svg>
                      View Certificate
                    </button>
                  </div>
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

      {previewItem && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewItem.title} Certificate`}
          onClick={() => setPreviewItem(null)}
        >
          <div className="cert-modal-card glass-card" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-header">
              <div>
                <h4>{previewItem.title}</h4>
                <p>{previewItem.organization}</p>
              </div>
              <button
                type="button"
                className="cert-modal-close"
                aria-label="Close certificate preview"
                onClick={() => setPreviewItem(null)}
              >
                &times;
              </button>
            </div>
            <div className="cert-modal-body">
              <img
                src={previewItem.certificateUrl}
                alt={`${previewItem.title} - ${previewItem.organization}`}
                className="cert-modal-img"
              />
            </div>
            <div className="cert-modal-footer">
              <a
                href={previewItem.certificateUrl}
                target="_blank"
                rel="noreferrer"
                className="project-btn btn-primary-outline cert-preview-btn"
              >
                Open Full Image
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
