
import { useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";

function Terminal() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([
    "AJIT.EXE INTERACTIVE TERMINAL",
    "Type 'help' to explore available commands.",
  ]);

  const commands = {
    help: [
      "Available commands:",
      "about    - About Ajit Kumar",
      "skills   - Current learning stack",
      "projects - View featured project",
      "socials  - Find my profiles",
      "clear    - Clear terminal",
    ],
    about: [
      "NAME: Ajit Kumar",
      "ROLE: Student Developer & Founder",
      "FOCUS: MERN Stack + DSA",
    ],
    skills: [
      "Frontend: HTML, CSS, JavaScript, React",
      "Backend: Node.js, Express, MongoDB",
      "Programming: C++, DSA",
    ],
    projects: [
      "CollegeGroundReality",
      "https://www.collegegroundreality.com/",
    ],
    socials: [
      "LinkedIn: linkedin.com/in/ajit-kumar-ydv",
      "GitHub: github.com/ajit-kumar-ydv",
      "LeetCode: leetcode.com/u/Ajit_Kumar_ydv",
    ],
  };

  const runCommand = (e) => {
    e.preventDefault();

    const input = command.trim().toLowerCase();
    if (!input) return;

    if (input === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }

    const output = commands[input] || [
      `Command not found: ${input}`,
      "Type 'help' to see available commands.",
    ];

    setHistory((prev) => [
      ...prev,
      `root@ajit:~$ ${input}`,
      ...output,
    ]);

    setCommand("");
  };

  return (
    <section className="section terminal-section" id="terminal">
      <div className="section-heading">
        <p className="section-tag">// 04. INTERACTIVE_SHELL</p>
        <h2>
          ENTER THE <span>TERMINAL.</span>
        </h2>
        <p>Explore my digital identity using commands.</p>
      </div>

      <div className="interactive-terminal">
        <div className="interactive-terminal-header">
          <div className="terminal-dots">
            <i /><i /><i />
          </div>

          <span>root@ajit:~/portfolio</span>
          <TerminalIcon size={17} />
        </div>

        <div className="terminal-output">
          {history.map((line, index) => (
            <p key={index} className="terminal-line">
              {line}
            </p>
          ))}
        </div>

        <form className="terminal-input" onSubmit={runCommand}>
          <span>root@ajit:~$</span>

          <input
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            placeholder="Type a command..."
            autoComplete="off"
            spellCheck="false"
            aria-label="Terminal command"
          />

          <button type="submit">RUN ↵</button>
        </form>
      </div>
    </section>
  );
}

export default Terminal;
