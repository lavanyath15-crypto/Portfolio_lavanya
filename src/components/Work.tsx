import { FocusEvent, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ProjectCard from "./ProjectCard";
import { projects } from "./projects";
import { scrollToPosition } from "./Navbar";
import { useSeen } from "./utils/useSeen";
import "./styles/Work.css";

gsap.registerPlugin(useGSAP);

const Work = () => {
  const flexRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  const showImages = useSeen("#about, #work");

  // Distance from the resting position until the last card is fully in view.
  const distance = () => {
    const flex = flexRef.current!;
    const last = flex.lastElementChild as HTMLElement;
    return Math.max(0, last.offsetLeft + last.offsetWidth - flex.clientWidth);
  };

  // Desktop: the section stays put while the cards slide past.
  // Smaller screens: the cards are a normal vertical list.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1025px)", () => {
      gsap.to(flexRef.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
          id: "work",
          onUpdate: ({ progress }) => {
            barRef.current!.style.transform = `scaleX(${progress})`;
            countRef.current!.textContent = String(
              Math.round(progress * (projects.length - 1)) + 1
            );
          },
        },
      });
    });
  }, []);

  // Keyboard users: bring the card that holds the focused link into view.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const trigger = ScrollTrigger.getById("work");
    if (!trigger || !e.target.matches(":focus-visible")) return;
    const card = e.target.closest<HTMLElement>(".work-box")!;
    scrollToPosition(trigger.start + Math.min(card.offsetLeft, distance()));
  };

  return (
    <section className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header">
          <h2 className="section-heading">
            Featured <span>Projects</span>
          </h2>
          <div className="work-progress" aria-hidden="true">
            <span>
              0<span ref={countRef}>1</span> / 0{projects.length}
            </span>
            <div className="work-progress-track">
              <div className="work-progress-bar" ref={barRef}></div>
            </div>
          </div>
        </div>
        <div className="work-flex" ref={flexRef} onFocus={onFocus}>
          {projects.map((project, index) => (
            <ProjectCard
              project={project}
              index={index}
              showImages={showImages}
              key={project.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
