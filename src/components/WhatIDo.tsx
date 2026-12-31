import "./styles/WhatIDo.css";

const skills = [
  {
    title: "SOFTWARE & IOT",
    subtitle: "Web, mobile and hardware",
    text: "Building web apps, Android apps and connected systems, from React dashboards to ESP32 sensors.",
    tags: [
      "Java",
      "Python",
      "C / C++",
      "HTML & CSS",
      "React",
      "FastAPI",
      "Node.js & Express",
      "MongoDB",
      "Android",
      "Firebase",
      "Supabase",
      "ESP32",
    ],
  },
  {
    title: "AI & SECURITY",
    subtitle: "Data, models and networks",
    text: "Training neural networks, adding LLM features to apps, and exploring how systems are scanned and secured.",
    tags: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "scikit-learn",
      "ANN & CNN",
      "LLM integration",
      "Port scanning",
      "JWT auth",
      "Networking",
      "Kali Linux (basics)",
    ],
  },
];

const WhatIDo = () => {
  return (
    <section className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          WHAT
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          {skills.map((skill) => (
            <div className="what-content" key={skill.title}>
              <h3>{skill.title}</h3>
              <h4>{skill.subtitle}</h4>
              <p>{skill.text}</p>
              <div className="what-content-flex">
                {skill.tags.map((tag) => (
                  <div className="what-tags" key={tag}>
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
