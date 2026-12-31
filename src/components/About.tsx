import "./styles/About.css";

const facts = [
  { label: "Looking for", value: "Software engineering internship" },
  { label: "Degree", value: "B.Tech, MIT Academy of Engineering" },
  { label: "Graduating", value: "2028" },
  { label: "Based in", value: "Pune, India" },
  { label: "Off screen", value: "🏏 College cricket team captain" },
];

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-me">
        <h2 className="title">About Me</h2>
        <p className="para">
          B.Tech Software Engineering student who has built projects in AI, IoT,
          cybersecurity and Android development using Java and Python. Seeking a
          software engineering internship to contribute to a development team and
          build practical software.
        </p>
        <dl className="about-facts">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default About;
