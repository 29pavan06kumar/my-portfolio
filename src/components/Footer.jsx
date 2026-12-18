
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="#home" className="footer-logo">
          PAVAN KUMAR<span>.</span>
        </a>

        <p>
          Building thoughtful digital experiences
          through code and creativity.
        </p>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Pavan Kumar. All rights reserved.</span>

        <div className="footer-socials">
          <a
            href="https://www.linkedin.com/in/pavankumar-chakala"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/29-pavan-06-kumar"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>

        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
