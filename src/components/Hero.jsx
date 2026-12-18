
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <div className="availability">
          <span className="status-dot"></span>
          OPEN TO OPPORTUNITIES
        </div>

        <h1>
          I turn ideas into
          <br />
          digital <span>experiences.</span>
        </h1>

        <p className="hero-description">
          I'm a developer focused on building modern websites,
          useful applications and AI-powered products.
          I enjoy turning creative ideas into practical
          digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#work" className="hero-primary">
            Explore my work →
          </a>

          <a href="#about" className="hero-secondary">
            About me
          </a>
        </div>

        <div className="hero-note">
          Based in India · Available for internships & freelance projects
        </div>

      </div>
    </section>
  );
}

export default Hero;
