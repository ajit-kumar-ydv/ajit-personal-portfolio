
import {
  Code2,
  ArrowUpRight,
  Terminal,
  GitBranch,
  LinkInterlockedIcon,
} from "lucide-react";

function Contact() {
  const socials = [
    {
      name: "LINKEDIN",
      username: "Connect professionally",
      link: "https://www.linkedin.com/in/ajit-kumar-ydv/",
      icon: LinkInterlockedIcon,
    },
    {
      name: "GITHUB",
      username: "Explore my code",
      link: "https://github.com/ajit-kumar-ydv",
      icon: GitBranch,
    },
    {
      name: "LEETCODE",
      username: "Track my DSA journey",
      link: "https://leetcode.com/u/Ajit_Kumar_ydv/",
      icon: Code2,
    },
  ];

  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading">
        <p className="section-tag">// 05. ESTABLISH_CONNECTION</p>
        <h2>
          LET'S BUILD <span>SOMETHING.</span>
        </h2>
        <p>Open to meaningful conversations and learning opportunities.</p>
      </div>

      <div className="contact-main">
        <Terminal size={35} color="var(--green)" />

        <h3>
          HAVE A PROJECT OR <span>OPPORTUNITY?</span>
        </h3>

        <p>
          I'm always interested in connecting with developers,
          teams and people who love building useful things.
        </p>

        <a
          href="https://www.linkedin.com/in/ajit-kumar-ydv/"
          target="_blank"
          rel="noreferrer"
          className="contact-cta"
        >
          CONNECT WITH ME <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="social-grid">
        {socials.map((item) => {
          const Icon = item.icon;

          return (
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="social-card"
              key={item.name}
            >
              <Icon size={22} />

              <div>
                <h4>{item.name}</h4>
                <p>{item.username}</p>
              </div>

              <ArrowUpRight size={17} />
            </a>
          );
        })}
      </div>
    </section>
  );
}

export default Contact;
