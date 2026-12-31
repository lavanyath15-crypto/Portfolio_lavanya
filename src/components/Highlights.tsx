import { useEffect, useRef } from "react";
import gsap from "gsap";
import Marquee from "react-fast-marquee";
import { reducedMotion } from "./utils/reveal";
import "./styles/Highlights.css";

const topics = [
  "Full-stack web",
  "Artificial intelligence",
  "IoT systems",
  "Android apps",
  "Cybersecurity",
];

const stats = [
  { value: 5, label: "Projects built", note: "Web, AI, IoT and security" },
  { value: 2, label: "Live web apps", note: "Open them below" },
  { value: 2, label: "Internships", note: "Krutanic and Cisco (virtual)" },
  { value: 6, label: "Hackathons & contests", note: "Finalist in 4 of them" },
];

const Highlights = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  // Count up once, when the numbers first come into view.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        gsap.from(grid.querySelectorAll(".stat-value"), {
          textContent: 0,
          snap: { textContent: 1 },
          duration: 1.2,
          stagger: 0.15,
          ease: "power1.out",
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="highlights-section" aria-label="At a glance">
      <div className="highlights-band" aria-hidden="true">
        <Marquee autoFill speed={70} play={!reducedMotion()}>
          {topics.map((topic) => (
            <span key={topic}>{topic}</span>
          ))}
        </Marquee>
      </div>
      <div className="stats-grid section-container" ref={gridRef}>
        {stats.map(({ value, label, note }) => (
          <div className="stat-card reveal" key={label}>
            <div className="stat-value">{value}</div>
            <h3>{label}</h3>
            <p>{note}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Highlights;
