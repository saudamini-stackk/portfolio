import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact">

      <span className="section-tag">
        GET IN TOUCH
      </span>

      <h2>
        Let's connect and build something meaningful.
      </h2>

      <div className="underline center"></div>

      <p className="contact-text">
        Whether it's a project, collaboration or simply a conversation,
        I'd love to hear from you.
      </p>

      <div className="contact-card">

        <a
          href="mailto:2025.saudamini@isu.ac.in"
          className="contact-link"
        >
          <FaEnvelope />
          2025.saudamini@isu.ac.in
        </a>

        <a
          href="https://github.com/saudamini-stackk"
          target="_blank"
          rel="noreferrer"
          className="contact-link"
        >
          <FaGithub />
          github.com/saudamini-stackk
        </a>

        <a
          href="https://www.linkedin.com/in/saudamini-nayak-9b6872370/"
          target="_blank"
          rel="noreferrer"
          className="contact-link"
        >
          <FaLinkedin />
          linkedin.com/in/saudamini-nayak
        </a>

      </div>

    </section>
  );
}

export default Contact;