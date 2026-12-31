import { lazy, Suspense, useEffect, useRef, useState } from "react";

const TechBalls = lazy(() => import("./TechBalls"));

/** Downloads the heavy 3D and physics code only when the reader gets close. */
const TechStack = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    // The projects section comes well before this one, so the code is usually
    // ready on arrival. Watching this section too covers jumps past it.
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      setNear(true);
      observer.disconnect();
    });
    observer.observe(document.querySelector("#work")!);
    observer.observe(sectionRef.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="techstack" ref={sectionRef}>
      <h2>My Techstack</h2>
      {near && (
        <Suspense>
          <TechBalls />
        </Suspense>
      )}
    </div>
  );
};

export default TechStack;
