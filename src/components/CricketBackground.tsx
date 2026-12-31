import { CSSProperties } from "react";
import "./styles/CricketBackground.css";

const icons = ["🏏", "🔴", "🏏", "🏆"];

/** Scattered down the page edges; anything past the end of the page is cut. */
const CricketBackground = () => (
  <div className="cricket-background" aria-hidden="true">
    {Array.from({ length: 36 }, (_, i) => (
      <span key={i} style={{ "--i": i } as CSSProperties}>
        {icons[i % icons.length]}
      </span>
    ))}
  </div>
);

export default CricketBackground;
