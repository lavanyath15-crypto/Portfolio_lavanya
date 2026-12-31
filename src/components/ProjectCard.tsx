import { CSSProperties, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { MdArrowOutward, MdCheck } from "react-icons/md";
import { Project } from "./projects";

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [active, setActive] = useState(0);
  const { name, images, live, code } = project;

  // The other screenshots download when someone reaches for the tabs.
  const preload = () =>
    images.forEach(({ src }) => {
      new Image().src = src;
    });

  return (
    <article
      className="work-box"
      style={{ "--accent": project.accent } as CSSProperties}
    >
      <div className="work-media">
        <div className={live ? "work-frame work-browser" : "work-frame"}>
          {live && (
            <div className="work-bar">
              <i></i>
              <i></i>
              <i></i>
              <span>{new URL(live).host}</span>
            </div>
          )}
          <img
            loading="lazy" // must come before src to take effect in React
            decoding="async"
            src={images[active].src}
            alt={`${name}: ${images[active].label}`}
            width="1600"
            height="1000"
          />
        </div>
        {images.length > 1 && (
          <div
            className="work-tabs"
            onPointerEnter={preload}
            onFocus={preload}
          >
            {images.map(({ label }, i) => (
              <button
                key={label}
                aria-pressed={i === active}
                data-cursor="disable"
                onClick={() => setActive(i)}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="work-info">
        <div className="work-number">0{index + 1}</div>
        <h3>{name}</h3>
        <p className="work-category">{project.category}</p>
        <p>{project.description}</p>
        <ul className="work-highlights">
          {project.highlights.map((text) => (
            <li key={text}>
              <MdCheck aria-hidden="true" /> {text}
            </li>
          ))}
        </ul>
        <ul className="work-tools" aria-label="Built with">
          {project.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        {(live || code) && (
          <div className="work-links">
            {live && (
              <a
                className="button button-primary"
                href={live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${name} live demo`}
                data-cursor="disable"
              >
                Live demo <MdArrowOutward />
              </a>
            )}
            {code && (
              <a
                className="button"
                href={code}
                target="_blank"
                rel="noreferrer"
                aria-label={`${name} code on GitHub`}
                data-cursor="disable"
              >
                <FaGithub /> Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
