
import { Code2, Target, Rocket, Terminal } from "lucide-react";

function About() {
  const stats = [
    { label: "CURRENT ROLE", value: "Student Developer" },
    { label: "PROJECT", value: "CollegeGroundReality" },
    { label: "FOCUS", value: "MERN Stack + DSA" },
  ];

  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <p className="section-tag">// 01. ABOUT_ME</p>
        <h2>
          BEHIND THE <span>CODE.</span>
        </h2>
        <p>Every developer has a story. Here's mine.</p>
      </div>

      <div className="about-grid">
        <div className="about-main">
          <div className="about-icon">
            <Terminal size={25} />
          </div>

          <h3>Curiosity drives. <span>Code builds.</span></h3>

          <p>
            I'm Ajit Kumar, an IT undergraduate and aspiring software
            engineer. I enjoy understanding how technology works,
            solving programming problems and creating useful products.
          </p>

          <p>
            I'm currently focused on MERN Stack development and
            Data Structures & Algorithms while building
            CollegeGroundReality as my independent project.
          </p>

          <div className="about-tags">
            <span>LEARNING</span>
            <span>BUILDING</span>
            <span>IMPROVING</span>
          </div>
        </div>

        <div className="about-stats">
          {stats.map((item, index) => (
            <div className="stat-card" key={item.label}>
              <span>0{index + 1} / {item.label}</span>
              <h3>{item.value}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
