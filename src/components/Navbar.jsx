function Navbar() {
  return (
    <nav className="navbar">

      <div className="nav-brand">

        <button className="logo-box">
          SN
        </button>

        <span className="brand-name">
          Saudamini Nayak
        </span>

      </div>

      <div className="nav-links">

        <a href="#about">
          About
        </a>

        <a href="#skills">
          Skills
        </a>

        <a href="#projects">
          Projects
        </a>

        <a href="#contact">
          Contact
        </a>

      </div>

    </nav>
  );
}

export default Navbar;