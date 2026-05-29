import { FaGithub } from "react-icons/fa";

function Projects() {
  return (
    <section id="projects" className="projects">

      <span className="section-tag">
       FEATURED PROJECTS
      </span>

      <h2>
        Projects that showcase my learning and development journey.
      </h2>

      <div className="underline center"></div>

      <div className="projects-grid">

        <div className="project-card">

          <h3>React Quiz App</h3>

          <p>
            Interactive quiz application built using React JS with
            reusable components, dynamic score calculation and
            responsive design.
          </p>

          <span className="tech-stack">
            React JS
          </span>

          <a
            href="https://github.com/saudamini-stackk/reactjs-miniquiz"
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            <FaGithub />
            View Repository
          </a>

        </div>

        <div className="project-card">

          <h3>Even Odd Checker</h3>

          <p>
            JavaScript application that determines whether a number
            is even or odd using user input and conditional logic.
          </p>

          <span className="tech-stack">
            HTML • CSS • JavaScript
          </span>

          <a
            href="https://github.com/saudamini-stackk/mini-project-js-even-odd-checker-"
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            <FaGithub />
            View Repository
          </a>

        </div>

        <div className="project-card">

          <h3>Parallel API Data Checker</h3>

          <p>
            Fetches and displays data from multiple APIs
            simultaneously while handling asynchronous
            operations efficiently.
          </p>

          <span className="tech-stack">
            HTML • CSS • JavaScript
          </span>

          <a
            href="https://github.com/saudamini-stackk/html-css-js-casestudy"
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            <FaGithub />
            View Repository
          </a>

        </div>

      </div>

    </section>
  );
}

export default Projects;