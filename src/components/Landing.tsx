import { PropsWithChildren } from "react";
import { MdArrowDownward } from "react-icons/md";
import { goTo } from "./Navbar";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <section className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-shapes" aria-hidden="true">
          <svg className="shape-star" viewBox="0 0 100 100">
            <path d="M50 4 61 36 95 38 68 59 78 92 50 72 22 92 32 59 5 38 39 36Z" />
          </svg>
          <svg className="shape-wave" viewBox="0 0 160 40">
            <path d="M4 28 Q22 0 40 20 T76 20 T112 20 T156 12" />
          </svg>
          <svg className="shape-plus" viewBox="0 0 100 100">
            <path d="M36 6h28v30h30v28H64v30H36V64H6V36h30Z" />
          </svg>
          <div className="shape-ring"></div>
          <span className="shape-bat">🏏</span>
        </div>
        <div className="landing-intro">
          <p className="landing-hello">Hello! I'm</p>
          <h1>
            LAVANYA
            <br />
            <span>UIKEY</span>
          </h1>
          <p className="landing-status">Open to internships</p>
        </div>
        <div className="landing-info">
          <p className="landing-role">Software Engineering</p>
          <div className="landing-swap">
            <div className="landing-h2-info">Developer</div>
            <div className="landing-h2-info-1">Student</div>
          </div>
          <p className="landing-pitch">
            I build web, AI and IoT projects around real problems, from civic
            reporting to industrial energy use.
          </p>
          <div className="landing-actions">
            <a
              className="button button-primary"
              href="#work"
              data-cursor="disable"
              onClick={(e) => goTo(e, "#work")}
            >
              View projects <MdArrowDownward />
            </a>
            <a
              className="button"
              href="#contact"
              data-cursor="disable"
              onClick={(e) => goTo(e, "#contact")}
            >
              Contact me
            </a>
          </div>
        </div>
      </div>
      {children}
    </section>
  );
};

export default Landing;
