import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const skills = [
  {
    title: "SOFTWARE & IOT",
    subtitle: "Web, mobile and hardware",
    text: "Building web apps, Android apps and connected systems, from React dashboards to ESP32 sensors.",
    tags: [
      "Java",
      "Python",
      "C / C++",
      "HTML & CSS",
      "React",
      "FastAPI",
      "Node.js (basics)",
      "Android",
      "Firebase",
      "Supabase",
      "ESP32",
    ],
  },
  {
    title: "AI & SECURITY",
    subtitle: "Data, models and networks",
    text: "Training neural networks, adding LLM features to apps, and exploring how systems are scanned and secured.",
    tags: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "scikit-learn",
      "ANN & CNN",
      "LLM integration",
      "Port scanning",
      "JWT auth",
      "Networking",
      "Kali Linux (basics)",
    ],
  },
];

const WhatIDo = () => {
  const boxRef = useRef<HTMLDivElement>(null);

  // Touch screens have no hover, so a tap expands a card instead.
  useEffect(() => {
    const box = boxRef.current;
    if (!box || !ScrollTrigger.isTouch) return;
    const cards = Array.from(box.children);
    cards.forEach((card) => card.classList.remove("what-noTouch"));
    const onClick = (e: MouseEvent) => {
      const clicked = (e.target as HTMLElement).closest(".what-content");
      cards.forEach((card) =>
        card === clicked
          ? card.classList.toggle("what-content-active")
          : card.classList.remove("what-content-active")
      );
    };
    box.addEventListener("click", onClick);
    return () => box.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          WHAT
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in" ref={boxRef}>
          {skills.map((skill) => (
            <div className="what-content what-noTouch" key={skill.title}>
              <h3>{skill.title}</h3>
              <h4>{skill.subtitle}</h4>
              <p>{skill.text}</p>
              <div className="what-content-flex">
                {skill.tags.map((tag) => (
                  <div className="what-tags" key={tag}>
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;
