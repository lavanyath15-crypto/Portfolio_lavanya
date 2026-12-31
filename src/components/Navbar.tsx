import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const links = [
  { label: "ABOUT", target: "#about" },
  { label: "EXPERIENCE", target: "#career" },
  { label: "PROJECTS", target: "#work" },
  { label: "ACHIEVEMENTS", target: "#achievements" },
  { label: "CONTACT", target: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const onResize = () => ScrollSmoother.refresh(true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const goTo = (e: React.MouseEvent, target: string) => {
    setOpen(false);
    if (window.innerWidth > 1024) {
      e.preventDefault();
      smoother.scrollTo(target, true, "top top");
    }
  };

  return (
    <div className="header">
      <a href="/#" className="navbar-title" data-cursor="disable">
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
      <ul id="navbar-links" className={open ? "navbar-open" : ""}>
        {links.map(({ label, target }) => (
          <li key={target}>
            <a
              href={target}
              data-cursor="disable"
              onClick={(e) => goTo(e, target)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Navbar;
