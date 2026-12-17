import { ROLES } from '../data/portfolioData';
import { useTypewriter } from '../hooks/useTypewriter';

export default function Hero() {
  const typedText = useTypewriter(ROLES);

  return (
    <header className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="greeting-badge">👋 Welcome to my portfolio</div>
          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">Maheswari</span>
          </h1>
          <h2 className="hero-subtitle">
            I am a <span id="typed-text">{typedText}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="hero-description">
            Computer Science student and full-stack software engineer passionate about building dynamic web
            applications. Specializing in MERN stack development, WebRTC realtime engines, AI model building, and
            automated backend systems.
          </p>
          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get In Touch
            </a>
          </div>
        </div>

        <div className="hero-graphics">
          <div className="profile-card">
            <div className="profile-avatar">
              <svg viewBox="0 0 100 100" width="120" height="120" className="avatar-svg">
                <defs>
                  <linearGradient id="g-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff9900" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  stroke="url(#g-ring)"
                  strokeWidth="3"
                  fill="none"
                  className="rotating-ring"
                />
              </svg>
              <img src="/profile.png" alt="Devarakonda Maheswari" className="avatar-img" />
            </div>
            <div className="profile-info">
              <h3>Maheswari Devarakonda</h3>
              <p>Software Engineering Intern</p>
              <div className="badge-list">
                <span className="mini-badge">MERN Stack</span>
                <span className="mini-badge">WebRTC &amp; Sockets</span>
                <span className="mini-badge">Yanam, Puducherry</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
