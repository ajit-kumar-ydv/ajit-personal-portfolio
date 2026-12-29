
import {
  Code2,
  Globe,
  Database,
  Terminal,
  Braces,
  GitBranch,
} from "lucide-react";

function Skills() {
  const skillGroups = [
    {
      title: "FRONTEND",
      icon: Globe,
      skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    },
    {
      title: "BACKEND",
      icon: Database,
      skills: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
    },
    {
      title: "PROGRAMMING",
      icon: Code2,
      skills: ["C++", "DSA", "Problem Solving"],
    },
    {
      title: "DEVELOPER TOOLS",
      icon: GitBranch,
      skills: ["Git", "GitHub", "VS Code", "Postman"],
    },
  ];

  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p className="section-tag">// 02. TECH_STACK</p>
        <h2>
          MY TECH <span>ARSENAL.</span>
        </h2>
        <p>Technologies I'm learning and working with.</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <div className="skill-card" key={group.title}>
              <div className="skill-card-top">
                <Icon size={23} />
                <span>MODULE_0{index + 1}</span>
              </div>

              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <div className="module-status">
                <i /> ACTIVE LEARNING
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
