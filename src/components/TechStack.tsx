import { lazy, Suspense } from "react";
import { useSeen } from "./utils/useSeen";

const TechBalls = lazy(() => import("./TechBalls"));

/**
 * Downloads the heavy 3D and physics code only when the reader gets close:
 * after the projects, so it never competes with their screenshots.
 */
const TechStack = () => {
  const near = useSeen("#achievements, .techstack");

  return (
    <div className="techstack">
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
