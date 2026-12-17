import { ABOUT_STATS } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">Get to know me</span>
          <h2 className="section-title">About Me</h2>
          <div className="title-underline" />
        </div>
        <div className="about-grid">
          <div className="about-card glass-card">
            <h3>My Profile</h3>
            <p>
              I am a Computer Science &amp; Engineering student (2023 - 2027) pursuing my B.Tech at Baba Institute of
              Technology and Sciences (BITS Vizag) with an 8.0 CGPA. I hold a strong foundation in core computer science
              concepts, web engineering, and database design.
            </p>
            <p>
              My passion lies in full-stack web development and AI technologies. From developing self-healing scheduling
              backends in MERN to building real-time video collaboration rooms and social platforms during my CodeAlpha
              internship, I enjoy transforming ideas into responsive, real-world web applications.
            </p>
          </div>
          <div className="about-stats-card glass-card">
            {ABOUT_STATS.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <span className="stat-number gradient-text">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
