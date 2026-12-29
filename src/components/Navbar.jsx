
import { GitBranch, LinkInterlockedIcon, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "ABOUT", href: "#about" },
    { name: "SKILLS", href: "#skills" },
    { name: "PROJECTS", href: "#projects" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        AJIT<span>.EXE</span>
      </a>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="nav-socials">
        <a href="https://github.com/ajit-kumar-ydv"
          target="_blank" rel="noreferrer">
          <GitBranch size={19} />
        </a>
        <a href="https://www.linkedin.com/in/ajit-kumar-ydv/"
          target="_blank" rel="noreferrer">
          <LinkInterlockedIcon size={19} />
        </a>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}

export default Navbar;
