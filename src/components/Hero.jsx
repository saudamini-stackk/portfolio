function Hero() {
  return (
    <section className="hero">

      <div className="hero-glow"></div>

      <div className="hero-left">

        <div className="availability">
          AVAILABLE FOR OPPORTUNITIES
        </div>

        <h1>
          Saudamini
          <br />
          Nayak
        </h1>

        <h2>
          Frontend Developer & Computer Science Student
        </h2>

        <p>
          Passionate about creating elegant, responsive and
          user-focused digital experiences. Currently pursuing
          Computer Science at ITM Skills University while
          building projects with React, JavaScript and modern
          web technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            VIEW PROJECTS →
          </a>
        </div>

      </div>

      <div className="hero-right">

        <div className="profile-circle">
          <img
            src="/profile.png"
            alt="Saudamini Nayak"
          />
        </div>

      </div>

    </section>
  );
}

export default Hero;