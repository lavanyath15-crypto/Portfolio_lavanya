import { FaPeopleGroup, FaRegCalendarCheck, FaShieldHalved } from "react-icons/fa6";
import { MdSportsCricket } from "react-icons/md";
import "./styles/Cricket.css";

const scores = [
  { value: "3", label: "years as college captain" },
  { value: "U-14", label: "VCA, BCCI level" },
  { value: "U-16", label: "VCA, BCCI level" },
];

const innings = [
  {
    icon: <FaShieldHalved />,
    title: "College team captain",
    text: "Led the college cricket team as captain for 3 years.",
    skill: "Leadership",
  },
  {
    icon: <MdSportsCricket />,
    title: "U‑14 & U‑16 cricket",
    text: "Played for the Vidarbha Cricket Association (VCA) at BCCI level in both age groups.",
    skill: "Discipline",
  },
  {
    icon: <FaPeopleGroup />,
    title: "MCA PCMC League",
    text: "Represented in the Maharashtra Cricket Association's PCMC league.",
    skill: "Teamwork",
  },
  {
    icon: <FaRegCalendarCheck />,
    title: "ACC Cricket Tournament",
    text: "Organized the tournament and ran it successfully.",
    skill: "Planning",
  },
];

const Cricket = () => {
  return (
    <section className="cricket-section" id="cricket">
      <div className="cricket-container section-container">
        <div className="cricket-intro">
          <p className="cricket-tag reveal">Beyond the code</p>
          <h2 className="reveal">
            Captain on <span>the pitch</span>
          </h2>
          <p className="cricket-text reveal">
            Cricket is where I come from outside tech. Captaining a team and
            organizing a tournament taught me to lead people, and I bring the
            same leadership to a project team.
          </p>
          <dl className="cricket-scoreboard reveal">
            {scores.map(({ value, label }) => (
              <div key={value}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="cricket-grid">
          {innings.map(({ icon, title, text, skill }) => (
            <article className="cricket-card reveal" key={title}>
              <div className="cricket-card-top">
                <div className="cricket-icon">{icon}</div>
                <span>{skill}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
      {/* A ball rolls along the ground and knocks the stumps */}
      <div className="cricket-ground" aria-hidden="true">
        <span className="cricket-bat">🏏</span>
        <i className="cricket-ball"></i>
        <svg className="cricket-stumps" viewBox="0 0 70 100">
          <path d="M13 14v86M35 14v86M57 14v86" />
          <path className="cricket-bails" d="M9 9h24M37 9h24" />
        </svg>
      </div>
    </section>
  );
};

export default Cricket;
