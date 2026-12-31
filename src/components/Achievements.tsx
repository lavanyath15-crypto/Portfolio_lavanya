import { FaTrophy, FaCertificate } from "react-icons/fa6";
import { MdSportsCricket } from "react-icons/md";
import "./styles/Achievements.css";

const groups = [
  {
    title: "Hackathons",
    icon: <FaTrophy />,
    items: [
      { name: "Nirman 4.0 Hackathon", detail: "Finalist" },
      { name: "Unleash LLM", detail: "Cleared Round 2" },
      { name: "Smart India Hackathon (SIH)", detail: "Participant" },
      { name: "PCCOE International Grand Hackathon", detail: "Participant" },
    ],
  },
  {
    title: "Sports",
    icon: <MdSportsCricket />,
    items: [
      { name: "Cricket, Under-14", detail: "Played at BCCI level" },
      { name: "Cricket, Under-16", detail: "Played at BCCI level" },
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
    <div className="achievements-section section-container" id="achievements">
      <h2 className="section-heading">
        Achievements <span>&amp;</span> Training
      </h2>
      <div className="achievements-grid">
        {groups.map((group) => (
          <div className="achievement-card" key={group.title}>
            <div className="card-header">
              <div className="card-icon">{group.icon}</div>
              <h3>{group.title}</h3>
            </div>
            <ul className="achievement-list">
              {group.items.map((item) => (
                <li key={item.name}>
                  <h4>{item.name}</h4>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
