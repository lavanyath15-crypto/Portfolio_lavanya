import { CSSProperties, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { MdArrowOutward, MdCheck, MdPlayArrow } from "react-icons/md";
import ProjectVideo from "./ProjectVideo";
import { Project } from "./projects";

interface Props {
  project: Project;
  index: number;
  /** False until the reader scrolls, so the first screen loads faster. */
  showImages: boolean;
}

const ProjectCard = ({ project, index, showImages }: Props) => {
  const [active, setActive] = useState(0);
  const { name, images, video, live, code } = project;
  const [playing, setPlaying] = useState(false);

  // The first screenshot downloads first, then the rest. The current one stays
  // up until the chosen one has arrived, so the frame is never blank.
  const [loaded, setLoaded] = useState<number[]>([]);
  const [shown, setShown] = useState(0);

  const choose = (i: number) => {
    setPlaying(false);
    setActive(i);
    if (loaded.includes(i)) setShown(i);
  };
  const onLoad = (i: number) => {
    setLoaded((list) => [...list, i]);
    if (i === active) setShown(i);
  };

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
          <div className="work-shots">
            {images.map(
              ({ label, src }, i) =>
                showImages &&
                (i === 0 || loaded.length > 0) && (
                  <img
                    key={src}
                    hidden={playing || i !== shown}
                    decoding="async"
                    onLoad={() => onLoad(i)}
                    src={src}
                    alt={`${name}: ${label}`}
                    width="1280"
                    height="800"
                  />
                )
            )}
            {video && playing && <ProjectVideo name={name} src={video} />}
            {video && !playing && (
              <button
                className="work-play"
                aria-label={`Watch the ${name} video`}
                data-cursor="disable"
                onClick={() => setPlaying(true)}
              >
                <MdPlayArrow aria-hidden="true" /> Watch video
              </button>
            )}
          </div>
        </div>
        {images.length > 1 && (
          <div className="work-tabs">
            {images.map(({ label }, i) => (
              <button
                key={label}
                aria-pressed={!playing && i === active}
                data-cursor="disable"
                onClick={() => choose(i)}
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
