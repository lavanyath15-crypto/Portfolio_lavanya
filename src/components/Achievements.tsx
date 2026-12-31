import { FaTrophy, FaCertificate } from "react-icons/fa6";
import "./styles/Achievements.css";

const groups = [
  {
    title: "Hackathons & Innovation Contests",
    icon: <FaTrophy />,
    items: [
      { name: "Nirman 4.0 Hackathon", detail: "Finalist", top: true },
      {
        name: "PCCOE International Grand Challenge",
        detail: "Finalist",
        top: true,
      },
      {
        name: "Seva First Innovation Challenge",
        detail: "Finalist",
        top: true,
      },
      {
        name: "KPIT Sparkle",
        detail: "Finalist, student innovation contest",
        top: true,
      },
      { name: "Unleash LLM", detail: "Cleared Round 2" },
      { name: "Smart India Hackathon (SIH)", detail: "Participant" },
    ],
  },
  {
    title: "Certifications",
    icon: <FaCertificate />,
    items: [
      { name: "Claude 101", detail: "Training" },
      { name: "Claude with Google Vertex AI", detail: "Training" },
      {
        name: "Model Context Protocol: Advanced Concepts",
        detail: "Coursework",
      },
      { name: "Node.js and Backend Development", detail: "GITs" },
      { name: "Introduction to Kali Linux Basics", detail: "Simplilearn" },
    ],
  },
];

const Achievements = () => {
  return (
    <section
      className="achievements-section section-container"
      id="achievements"
    >
      <h2 className="section-heading reveal">
        Achievements <span>&amp;</span> Training
      </h2>
      <div className="achievements-grid">
        {groups.map((group) => (
          <div className="achievement-card reveal" key={group.title}>
            <div className="card-header">
              <div className="card-icon">{group.icon}</div>
              <h3>{group.title}</h3>
            </div>
            <ul className="achievement-list">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className={"top" in item ? "achievement-top" : undefined}
                >
                  <h4>{item.name}</h4>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
