function Skills() {
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React JS",
    "Git",
    "GitHub",
    "C++",
    "Python",
    "Responsive Design",
    "API Integration",
    "Frontend Development",
    "Problem Solving",
  ];

  return (
    <section id="skills" className="skills">

      <span className="section-tag">
        TECHNICAL EXPERTISE
      </span>

      <h2>
        Technologies and skills I use to bring ideas to life.
      </h2>

      <div className="underline center"></div>

      <div className="skills-container">
        {skills.map((skill) => (
          <div key={skill} className="skill-pill">
            {skill}
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;