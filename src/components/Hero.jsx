import { ArrowUpRight, Download, Terminal } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow">
          <span className="status-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </p>

        <h1>
          THINK.
          <br />
          BUILD.
          <br />
          <span>REPEAT.</span>
        </h1>

        <h2>
          I'm <span className="highlight">Ajit Kumar</span>
        </h2>

        <p className="hero-description">
          Student Developer & Founder. Exploring technology, solving problems
          and turning ideas into real-world projects.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            EXPLORE PROJECTS <ArrowUpRight size={17} />
          </a>

          <a href="#contact" className="secondary-btn">
            LET'S CONNECT
          </a>
        </div>
      </div>

      <div className="terminal-card">
        <div className="terminal-header">
          <div className="terminal-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <span>ajit@developer:~</span>
          <Terminal size={16} />
        </div>

        <div className="terminal-content">
          <p>
            <span>$</span> whoami
          </p>
          <h3>Ajit Kumar</h3>

          <p>
            <span>$</span> current_role
          </p>
          <h3>Student Developer & Founder</h3>

          <p>
            <span>$</span> current_focus
          </p>
          <ul>
            <li>MERN Stack Development</li>
            <li>Data Structures & Algorithms</li>
            <li>CollegeGroundReality</li>
          </ul>

          <p className="terminal-success">
            <span>$</span> status: building<span className="cursor">_</span>
          </p>
        </div>
      </div>

      <div>
        <div className="hero-profile">
          <img
            src="/ajit-profile.jpeg"
            alt="Ajit Kumar - Student Developer and Founder"
          />
          <span className="profile-status">AVAILABLE ONLINE</span>
        </div>
        <a
          href="/Ajit-Kumar-CV.pdf"
          download="Ajit-Kumar-CV.pdf"
          className="cv-button"
        >
          <Download size={17} />
          DOWNLOAD MY CV
        </a>
      </div>
    </section>
  );
}

export default Hero;
