import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">What I work with</span>
          <h2 className="section-title">Technical Skills</h2>
          <div className="title-underline" />
        </div>
        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => (
            <div className="skills-category glass-card" key={category.title}>
              <div className="category-header">
                <svg className={`category-icon ${category.iconColor}`} viewBox="0 0 24 24" width="24" height="24">
                  <path fill="currentColor" d={category.iconPath} />
                </svg>
                <h3>{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill) => (
                  <span className={`skill-badge ${skill.glow}`} key={skill.name}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
