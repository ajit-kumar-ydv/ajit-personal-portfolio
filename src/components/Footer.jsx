
import { ArrowUp, Terminal } from "lucide-react";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a href="#home" className="footer-brand">
          <Terminal size={20} />
          AJIT<span>.EXE</span>
        </a>

        <a href="#home" className="back-to-top">
          BACK TO TOP <ArrowUp size={15} />
        </a>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Ajit Kumar. All rights reserved.</p>
        <p>DESIGNED & BUILT WITH <span>CODE.</span></p>
      </div>
    </footer>
  );
}

export default Footer;
