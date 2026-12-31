import { CSSProperties, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { MdArrowOutward, MdCheck } from "react-icons/md";
import { Project } from "./projects";

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [active, setActive] = useState(0);
  const { name, images, live, code } = project;

  // Once the first screenshot is needed, load the rest so tabs switch at once.
  const [loaded, setLoaded] = useState(false);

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
          {images.map(
            ({ label, src }, i) =>
              (i === 0 || loaded) && (
                <img
                  key={src}
                  hidden={i !== active}
                  loading={i === 0 ? "lazy" : undefined} // keep before src
                  decoding="async"
                  onLoad={() => setLoaded(true)}
                  src={src}
                  alt={`${name}: ${label}`}
                  width="1600"
                  height="1000"
                />
              )
          )}
        </div>
        {images.length > 1 && (
          <div className="work-tabs">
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
