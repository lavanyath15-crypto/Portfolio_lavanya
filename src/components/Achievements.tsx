import { FaTrophy, FaCertificate } from "react-icons/fa6";
import { MdSportsCricket } from "react-icons/md";
import "./styles/Achievements.css";

const Achievements = () => {
  return (
    <div className="achievements-section section-container" id="achievements">
      <div className="achievements-container">
        <h2>
          Achievements <span>&</span>
          <br /> Recognition
        </h2>

        <div className="achievements-grid">
          {/* Card 1: Hackathons & Competitions */}
          <div className="achievement-card">
            <div className="card-header">
              <div className="card-icon">
                <FaTrophy />
              </div>
              <h3>Hackathons & Contests</h3>
            </div>
            <ul className="achievement-list">
              <li className="achievement-item">
                <h4>Smart India Hackathon (SIH)</h4>
                <span className="issuer">National Level Innovation</span>
                <p>
                  Selected &amp; participated in national-tier hackathon solving critical technical challenges.
                </p>
              </li>
              <li className="achievement-item">
                <h4>PCCOE International Grand Hackathon</h4>
                <span className="issuer">International Level Competition</span>
                <p>
                  Engineered rapid prototype solutions in collaboration with global participants.
                </p>
              </li>
              <li className="achievement-item">
                <h4>Unleash LLM: Round 2 Qualified</h4>
                <span className="issuer">AI &amp; LLM Hackathon</span>
                <p>
                  Successfully cleared Round 2 demonstrating advanced Large Language Model integration and agentic logic.
                </p>
              </li>
              <li className="achievement-item">
                <h4>Finalist — Nirman 4.0 Hackathon</h4>
                <span className="issuer">Top Ranked Technical Finalist</span>
                <p>
                  Competed as a finalist with high-impact project engineering and execution.
                </p>
              </li>
            </ul>
          </div>

          {/* Card 2: Sports & Leadership */}
          <div className="achievement-card">
            <div className="card-header">
              <div className="card-icon">
                <MdSportsCricket />
              </div>
              <h3>Sports &amp; Leadership</h3>
            </div>
            <ul className="achievement-list">
              <li className="achievement-item">
                <h4>Professional Cricketer (BCCI Representation)</h4>
                <span className="issuer">BCCI Under-14 &amp; Under-16 Levels</span>
                <p>
                  Represented at prestigious BCCI U-14 and U-16 junior levels. Developed deep team discipline, high-pressure strategic execution, and leadership qualities.
                </p>
              </li>
              <li className="achievement-item">
                <h4>Competitive Athletic Resilience</h4>
                <span className="issuer">State &amp; Zonal Tournaments</span>
                <p>
                  Cultivated relentless work ethic, rapid adaptability, teamwork, and tactical problem-solving under competitive stakes.
                </p>
              </li>
            </ul>
          </div>

          {/* Card 3: Certifications */}
          <div className="achievement-card">
            <div className="card-header">
              <div className="card-icon">
                <FaCertificate />
              </div>
              <h3>Certifications</h3>
            </div>
            <ul className="achievement-list">
              <li className="achievement-item">
                <h4>Introduction to Kali Linux Basics</h4>
                <span className="issuer">Simplilearn</span>
                <p>
                  Hands-on security testing, terminal navigation, penetration fundamentals, and network assessment.
                </p>
              </li>
              <li className="achievement-item">
                <h4>Node.js &amp; Backend Development</h4>
                <span className="issuer">GITs</span>
                <p>
                  Server-side architecture, RESTful API design, middleware, and asynchronous JavaScript execution.
                </p>
              </li>
              <li className="achievement-item">
                <h4>Claude 101 &amp; Claude with Google Vertex AI</h4>
                <span className="issuer">Anthropic / Google Cloud</span>
                <p>
                  Enterprise LLM system prompt design, Vertex AI deployment, and context window optimization.
                </p>
              </li>
              <li className="achievement-item">
                <h4>Model Context Protocol (MCP)</h4>
                <span className="issuer">Advanced Agent Concepts</span>
                <p>
                  Architecting client-server tool and resource sharing protocols for next-generation autonomous AI agents.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;
