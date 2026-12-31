import "./styles/Career.css";

const entries = [
  {
    role: "Artificial Intelligence Intern",
    place: "Krutanic",
    date: "May – Jul 2025",
    text: "Built graphs to visualize data and applied machine learning fundamentals to practical AI implementations. Contributed to projects involving automation and intelligent systems.",
  },
  {
    role: "Networking Virtual Intern",
    place: "Cisco",
    date: "Jun – Aug 2025",
    text: "Configured routers and switches and practiced network troubleshooting in Cisco virtual labs. Studied networking protocols, cybersecurity and cloud-driven networking concepts.",
  },
  {
    role: "B.Tech in Software Engineering",
    place: "MIT Academy of Engineering, Pune",
    date: "2024 – 2028",
    text: "CGPA: 7.2. Expected graduation in 2028.",
  },
  {
    role: "12th (Higher Secondary)",
    place: "Dr. Ambedkar College, Nagpur",
    date: "2024",
    text: "Completed higher secondary education.",
  },
  {
    role: "10th (Secondary School)",
    place: "Stella Maris English Medium School",
    date: "2022",
    text: "Completed secondary school.",
  },
];

const Career = () => {
  return (
    <section className="career-section section-container" id="career">
      <h2 className="section-heading reveal">
        Experience <span>&amp;</span> Education
      </h2>
      <div className="career-info">
        <div className="career-timeline">
          <div className="career-dot"></div>
        </div>
        {entries.map((entry) => (
          <div className="career-info-box reveal" key={entry.role}>
            <div className="career-info-in">
              <div className="career-role">
                <h3>{entry.role}</h3>
                <p>{entry.place}</p>
              </div>
              <p className="career-date">{entry.date}</p>
            </div>
            <p className="career-text">{entry.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Career;
