import { MouseEvent, useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { reducedMotion } from "./utils/reveal";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
let smoother: ScrollSmoother;
export const getSmoother = () => smoother;

// The page moves this many times faster than the scrollbar.
const SPEED = 1.7;

const links = [
  { label: "ABOUT", target: "#about" },
  { label: "EXPERIENCE", target: "#career" },
  { label: "PROJECTS", target: "#work" },
  { label: "ACHIEVEMENTS", target: "#achievements" },
  { label: "CONTACT", target: "#contact" },
];

/** Scroll to a position taken from a ScrollTrigger (measured in page pixels). */
export const scrollToPosition = (y: number) => {
  const smooth = !reducedMotion();
  // One frame later, or the browser's own focus scrolling cancels it.
  requestAnimationFrame(() =>
    smoother.scrollTo(smooth ? y / SPEED : y, smooth)
  );
};

/** Smooth section links on desktop; small screens use the normal anchor. */
export const goTo = (e: MouseEvent, target: string) => {
  if (window.innerWidth > 1024) {
    e.preventDefault();
    // The projects section is pinned, so measuring it would give its far end.
    const pinned = target === "#work" && ScrollTrigger.getById("work");
    if (pinned) scrollToPosition(pinned.start);
    else smoother.scrollTo(target, !reducedMotion(), "top top");
  }
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    document.body.dataset.section = active;
  }, [active]);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: reducedMotion() ? 0 : 1.7,
      speed: SPEED,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
      // Keep keyboard focus on screen. The built-in version misjudges
      // positions below the pinned projects section.
      onFocusIn: (self, e) => {
        const target = e.target as HTMLElement;
        const inPinnedCard =
          ScrollTrigger.getById("work") && target.closest(".work-box");
        if (
          self.content().contains(target) &&
          !inPinnedCard && // handled in Work.tsx
          !ScrollTrigger.isInViewport(target)
        ) {
          scrollToPosition(
            target.getBoundingClientRect().top -
              self.content().getBoundingClientRect().top -
              window.innerHeight / 2
          );
        }
        return false;
      },
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const onResize = () => ScrollSmoother.refresh(true);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current!.style.transform = `scaleX(${
        max > 0 ? window.scrollY / max : 0
      })`;
    };
    // Web fonts change text heights, so measure the page again when they arrive.
    const onFonts = () => ScrollTrigger.refresh();
    document.fonts.addEventListener("loadingdone", onFonts);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the link of whichever section crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          const id = `#${target.id}`;
          setActive((now) => (isIntersecting ? id : now === id ? "" : now));
        }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    links.forEach(({ target }) =>
      observer.observe(document.querySelector(target)!)
    );

    return () => {
      document.fonts.removeEventListener("loadingdone", onFonts);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" ref={progressRef}></div>
      <header className="header">
        <a
          href="#landingDiv"
          className="navbar-title"
          aria-label="Lavanya Uikey, back to top"
          data-cursor="disable"
          onClick={(e) => goTo(e, "#landingDiv")}
        >
          LU
        </a>
        <a
          href="mailto:lavanyath15@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          lavanyath15@gmail.com
        </a>
        <button
          className="navbar-toggle"
          aria-expanded={open}
          aria-controls="navbar-links"
          onClick={() => setOpen(!open)}
        >
          {open ? "CLOSE" : "MENU"}
        </button>
        <nav aria-label="Main">
          <ul id="navbar-links" className={open ? "navbar-open" : ""}>
            {links.map(({ label, target }) => (
              <li key={target}>
                <a
                  href={target}
                  data-cursor="disable"
                  aria-current={active === target ? "true" : undefined}
                  onClick={(e) => {
                    setOpen(false);
                    goTo(e, target);
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
