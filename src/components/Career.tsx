import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          Experience <span>&</span>
          <br /> Education
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* Education 1 */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Software Engineering</h4>
                <h5>MIT Academy of Engineering, Pune</h5>
              </div>
              <h3>2024 – 2028</h3>
            </div>
            <p>
              Pursuing Bachelor of Technology with hands-on coursework and project engineering in Data Structures &amp; OOP (C++ &amp; Java), Full-Stack Web Development, IoT &amp; Embedded Systems, Database Management, and Artificial Intelligence.
            </p>
          </div>

          {/* Experience 1 */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Virtual Intern</h4>
                <h5>Cisco Networking Virtual Internship</h5>
              </div>
              <h3>Jun – Aug 2025</h3>
            </div>
            <p>
              Mastered networking fundamentals and protocols through Cisco virtual labs. Practiced router and switch configuration along with network troubleshooting, gaining deep exposure to cybersecurity and cloud-driven networking concepts.
            </p>
          </div>

          {/* Experience 2 */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Intern</h4>
                <h5>Krutanic Artificial Intelligence</h5>
              </div>
              <h3>May – Jul 2025</h3>
            </div>
            <p>
              Worked on applied AI concepts and practical implementations. Contributed to automation projects and intelligent systems, applying machine learning fundamentals while enhancing analytical problem-solving skills.
            </p>
          </div>

          {/* Education 2 */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>12th (Higher Secondary)</h4>
                <h5>Dr. Ambedkar College, Nagpur</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Completed Higher Secondary Education focusing on science and mathematics, building a rigorous analytical, computational, and quantitative problem-solving foundation.
            </p>
          </div>

          {/* Education 3 */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>10th (Secondary School)</h4>
                <h5>Stella Maris English Medium School</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Completed Secondary Schooling with academic excellence while simultaneously competing as a junior cricketer at BCCI levels, fostering leadership and team resilience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
