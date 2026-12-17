import { PROJECTS } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">My builds</span>
          <h2 className="section-title">Projects Showcase</h2>
          <div className="title-underline" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {PROJECTS.map((project) => (
            <div className="project-showcase glass-card" key={project.name}>
              <div className="project-visual">
                <div className="sync-illustration">
                  <div
                    className="calendar-grid"
                    style={
                      project.visual.gridBorderColor
                        ? { borderColor: project.visual.gridBorderColor }
                        : undefined
                    }
                  >
                    <div className="calendar-header-bar">
                      <span className="dot-red" />
                      <span className="dot-yellow" />
                      <span className="dot-green" />
                    </div>
                    <div className="calendar-body">
                      {project.visual.blocks.map((block) => (
                        <div
                          key={block.text}
                          className={`calendar-block${block.active ? ' active-block' : ''}${
                            block.animClass ? ` ${block.animClass}` : ''
                          }`}
                          style={block.style}
                        >
                          {block.text}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="project-details">
                <div className="project-meta-row">
                  {project.badges.map((badge) => (
                    <span
                      key={badge.text}
                      className={`project-badge${badge.isOrange ? ' bg-aws-orange' : ''}`}
                    >
                      {badge.text}
                    </span>
                  ))}
                </div>
                <h3 className="project-name">{project.name}</h3>
                <p className="project-desc">{project.description}</p>

                <h4 className="sub-heading">{project.featuresHeading}</h4>
                <ul className="features-list">
                  {project.features.map((feature) => (
                    <li key={feature.label}>
                      <strong>{feature.label}</strong>: {feature.text}
                    </li>
                  ))}
                </ul>

                <div className="project-tech-tags">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-btn btn-primary-outline"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18">
                        <path
                          fill="currentColor"
                          d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                        />
                      </svg>
                      Live Demo
                    </a>
                  )}
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-btn btn-secondary-outline"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18">
                      <path
                        fill="currentColor"
                        d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.41 6,9.54 6.63,8.85C6.53,8.6 6.18,7.58 6.73,6.21C6.73,6.21 7.56,5.95 9.45,7.23C10.24,7 11.09,6.9 11.93,6.9C12.77,6.9 13.62,7 14.4,7.23C16.3,5.95 17.12,6.21 17.12,6.21C17.67,7.58 17.32,8.6 17.22,8.85C17.85,9.54 18.23,10.41 18.23,11.5C18.23,15.32 15.9,16.16 13.67,16.41C14.03,16.72 14.35,17.33 14.35,18.27C14.35,19.62 14.34,20.71 14.34,21C14.34,21.27 14.5,21.58 15,21.5C18.96,20.17 21.82,16.42 21.82,12C21.82,6.58 17.42,2 12,2Z"
                      />
                    </svg>
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
