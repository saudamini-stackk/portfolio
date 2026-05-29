import {
  FaGraduationCap,
  FaMapMarkerAlt,
  FaCode,
  FaEnvelope
} from "react-icons/fa";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-left">

        <span className="section-tag">
          ABOUT ME
        </span>

        <h2>
          Building modern digital experiences with creativity and purpose.
        </h2>

        <div className="underline"></div>

        <p>
          I am Saudamini Nayak, a First Year B.Tech Computer Science
          student at ITM Skills University, Navi Mumbai.
        </p>

        <p>
          My journey into web development began with a curiosity
          about how websites and applications work behind the scenes.
          Since then, I have been exploring frontend development,
          React and modern web technologies.
        </p>

        <p>
          I enjoy transforming ideas into elegant, responsive and
          user-friendly digital experiences while continuously
          expanding my technical skills through projects and
          hands-on learning.
        </p>

      </div>

      <div className="facts-card">

        <h3>Quick Facts</h3>

        <div className="fact-item">
          <FaGraduationCap />
          <span>B.Tech Computer Science</span>
        </div>

        <div className="fact-item">
          <FaMapMarkerAlt />
          <span>Navi Mumbai, India</span>
        </div>

        <div className="fact-item">
          <FaCode />
          <span>Frontend Developer</span>
        </div>

        <div className="fact-item">
          <FaEnvelope />
          <span>2025.saudamini@isu.ac.in</span>
        </div>

      </div>

    </section>
  );
}

export default About;