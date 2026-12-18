
import './Contact.css';

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-heading">
        <span>GET IN TOUCH</span>

        <h2>
          Have an idea?
          <br />
          <span>Let's connect.</span>
        </h2>

        <p>
          I'm open to internship opportunities, freelance projects
          and collaborations. If you have something interesting
          in mind, feel free to reach out.
        </p>
      </div>

      <div className="contact-content">
        <div className="contact-details">
          <a href="mailto:pavan2906kumar@gmail.com" className="contact-item">
            <span className="contact-label">EMAIL</span>
            <h3>pavan2906kumar@gmail.com</h3>
            <span className="contact-arrow">↗</span>
          </a>

          <a href="tel:+918247081756" className="contact-item">
            <span className="contact-label">PHONE</span>
            <h3>+91 82470 81756</h3>
            <span className="contact-arrow">↗</span>
          </a>
        </div>

        <div className="contact-socials">
          <span className="contact-label">FIND ME ONLINE</span>

          <a
            href="https://www.linkedin.com/in/pavankumar-chakala"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <span>↗</span>
          </a>

          <a
            href="https://github.com/29-pavan-06-kumar"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
