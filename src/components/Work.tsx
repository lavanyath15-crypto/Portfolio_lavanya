import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface Project {
  name: string;
  category: string;
  tools: string;
  description: string;
  image: string;
  code?: string;
  live?: string;
}

const projects: Project[] = [
  {
    name: "E-Optimizer",
    category: "Energy optimization for ethanol plants",
    tools: "React, TypeScript, Python, scikit-learn, Supabase",
    description:
      "A dashboard that estimates energy use and CO₂e emissions and compares distillation settings. Its neural network, trained on a 365-day synthetic dataset, reached a test R² of 0.69 for electricity use. Includes LLM recommendations and 220+ automated tests.",
    image: "/images/project-eoptimizer.svg",
    code: "https://github.com/lavanyath15-crypto/e-optimizer",
    live: "https://e-optimizer-lava.netlify.app",
  },
  {
    name: "Project Vayu",
    category: "Smart air quality monitoring and purification",
    tools: "ESP32, Java, Android, Firebase",
    description:
      "An IoT system that monitors air quality in real time and controls a purifier automatically based on AQI levels. An Android app handles data monitoring and AI-powered air quality analysis.",
    image: "/images/project-vayu.svg",
  },
  {
    name: "ART-AI",
    category: "Autonomous Red Teaming AI",
    tools: "React, FastAPI, SQLAlchemy, JWT",
    description:
      "A security assessment demo platform. Its concurrent TCP scanner checks up to 22 common ports and rates the risk of each open service. Adds an AI security assistant and a Q-learning attack simulation across 4 modelled environments.",
    image: "/images/project-redteam.svg",
    code: "https://github.com/lavanyath15-crypto/ART-AI",
  },
  {
    name: "Digit Classifier",
    category: "Handwritten digit recognition",
    tools: "Python, TensorFlow",
    description:
      "A convolutional neural network (CNN) trained on the MNIST dataset, reaching 98.4% test accuracy.",
    image: "/images/project-digits.svg",
  },
];

const Work = () => {
  useGSAP(() => {
    // Distance from the resting position until the last card is fully in view.
    const distance = () => {
      const flex = document.querySelector<HTMLElement>(".work-flex")!;
      const last = flex.lastElementChild as HTMLElement;
      return Math.max(0, last.offsetLeft + last.offsetWidth - flex.clientWidth);
    };

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => `+=${distance()}`,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", { x: () => -distance(), ease: "none" });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2 className="section-heading">
          Featured <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <WorkImage
                image={project.image}
                alt={project.name}
                link={project.live ?? project.code}
              />
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <p className="work-tools">{project.tools}</p>
                <p>{project.description}</p>
                {(project.code || project.live) && (
                  <div className="work-links">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">
                        Live demo
                      </a>
                    )}
                    {project.code && (
                      <a href={project.code} target="_blank" rel="noreferrer">
                        Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
