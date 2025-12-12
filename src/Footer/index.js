import "./Footer.css";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa6";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="Footer">
      <div className="Footer-content">
        <p className="Footer-text">
          Developed by <span className="Footer-name">Juan David</span>
        </p>

        <div className="Footer-social">
          <a
            href="https://github.com/juanda404"
            target="_blank"
            rel="noopener noreferrer"
            className="Footer-link"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/juan-david-santamaria/"
            target="_blank"
            rel="noopener noreferrer"
            className="Footer-link"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://instagram.com/juanda404"
            target="_blank"
            rel="noopener noreferrer"
            className="Footer-link"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
        </div>

        <p className="Footer-copyright">© {currentYear} All rights reserved</p>
      </div>
    </footer>
  );
}

export { Footer };
