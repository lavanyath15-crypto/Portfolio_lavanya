import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    num: "01",
    name: "Autonomous Red Teaming AI",
    category: "AI & Cybersecurity Platform",
    tools: "Python, AI / LLM, Automated Vulnerability Scanner, Security Analytics, Interactive Dashboard",
    description:
      "Developed an AI-powered cybersecurity platform for web application vulnerability assessment. Integrated automated scanning, vulnerability detection, and AI-driven security analysis with an interactive dashboard and detailed security report generation.",
    image: "/images/project-redteam.svg",
    link: "https://github.com/lavanyath15-crypto",
  },
  {
    num: "02",
    name: "Project Vayu",
    category: "IoT & Smart Environmental Systems",
    tools: "ESP32 Sensors, Java, Firebase, Android App, AQI Analysis, Automation",
    description:
      "Developed an IoT-based system for real-time air quality monitoring and adaptive purification. Integrated ESP32 sensors with automatic purifier control based on AQI levels, along with a Java/Firebase Android application for live monitoring.",
    image: "/images/project-vayu.svg",
    link: "https://github.com/lavanyath15-crypto",
  },
  {
    num: "03",
    name: "E-Optimizer",
    category: "AI-Powered Industrial Optimization",
    tools: "XGBoost, ANN, LLM Recommendations, Python, Energy Analytics, Streamlit",
    description:
      "Developed an AI-powered platform to optimize energy consumption and reduce CO₂e emissions in ethanol plants. Integrated XGBoost, ANN, and LLM-based recommendations with an interactive dashboard for emissions estimation and performance comparison.",
    image: "/images/project-eoptimizer.svg",
    link: "https://github.com/lavanyath15-crypto",
  },
  {
    num: "04",
    name: "Model Context Protocol & LLM Agents",
    category: "Next-Gen AI & Agent Architecture",
    tools: "Model Context Protocol (MCP), Claude API, Google Vertex AI, Python, Prompt Engineering",
    description:
      "Researched and built advanced AI agent workflows leveraging Model Context Protocol (MCP) and Claude with Google Vertex AI. Implemented context-aware tool-calling architectures for automated reasoning and intelligent workflow execution.",
    image: "/images/project-mcp.svg",
    link: "https://github.com/lavanyath15-crypto",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (!box.length) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.num}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <p
                  style={{
                    marginTop: "12px",
                    fontSize: "13.5px",
                    lineHeight: "1.55",
                    color: "#adacac",
                    fontWeight: 300,
                  }}
                >
                  {project.description}
                </p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.name}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
