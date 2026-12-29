
import { ArrowUpRight, Globe, Code2, GitBranch } from "lucide-react";

function Projects() {
  const projects = [
    {
      id: "001",
      name: "CollegeGroundReality",
      type: "FLAGSHIP PROJECT",
      description:
        "A student-focused platform to explore colleges and universities before making admission decisions.",
      stack: ["React", "Node.js", "Express", "MongoDB"],
      live: "https://www.collegegroundreality.com/",
      github: "https://github.com/ajit-kumar-ydv",
      status: "LIVE",
    },
  ];

  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <p className="section-tag">// 03. PROJECT_DATABASE</p>
        <h2>
          BUILT WITH <span>PURPOSE.</span>
        </h2>
        <p>Ideas transformed into working software.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-top">
              <span>PROJECT_{project.id}</span>
              <span className="project-status">
                <i /> {project.status}
              </span>
            </div>

            <div className="project-icon">
              <Code2 size={30} />
            </div>

            <p className="project-type">{project.type}</p>
            <h3>{project.name}</h3>
            <p className="project-description">
              {project.description}
            </p>

            <div className="project-stack">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-actions">
              <a href={project.live} target="_blank" rel="noreferrer">
                <Globe size={16} /> LIVE PROJECT <ArrowUpRight size={15} />
              </a>

              <a href={project.github} target="_blank" rel="noreferrer">
                <GitBranch size={16} /> SOURCE CODE <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
