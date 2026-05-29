import {
  FaGithub,
  FaLinkedin
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <h3>Saudamini Nayak</h3>

      <p>
        B.Tech Computer Science Student • Frontend Developer
      </p>

      <div className="footer-icons">

        <a
          href="https://github.com/saudamini-stackk"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/saudamini-nayak-9b6872370/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

      </div>

      <span>
        © 2026 Saudamini Nayak
      </span>

    </footer>
  );
}

export default Footer;