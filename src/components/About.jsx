
import './About.css';

function About() {
  return (
    <section className="about" id="about">
      <div className="about-heading">
        <span>ABOUT ME</span>
        <h2>
          Curious by nature.
          <br />
          <span>Builder by choice.</span>
        </h2>
      </div>

      <div className="about-content">
        <div className="about-description">
          <p>
            I'm a computer science student focused on building
            modern websites, useful applications and AI-powered
            digital products.
          </p>

          <p>
            I enjoy turning ideas into real projects, exploring
            new technologies and understanding how things work
            beyond just writing code.
          </p>

          <p>
            Currently, I'm improving my full-stack development
            skills while working on projects and exploring
            opportunities to collaborate.
          </p>
        </div>

        <div className="about-details">
          <div>
            <span>01</span>
            <h3>Web Development</h3>
            <p>Building responsive and user-friendly websites.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Problem Solving</h3>
            <p>Learning fundamentals and improving through practice.</p>
          </div>

          <div>
            <span>03</span>
            <h3>AI & Innovation</h3>
            <p>Exploring AI-powered tools and practical products.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
