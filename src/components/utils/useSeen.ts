import { useEffect, useState } from "react";

/** True from the moment any element matching the selector is on screen. */
export function useSeen(selector: string) {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // A ratio of 0 only means the edges touch.
        if (!entries.some((entry) => entry.intersectionRatio > 0)) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.02 }
    );
    document.querySelectorAll(selector).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selector]);

  return seen;
}
