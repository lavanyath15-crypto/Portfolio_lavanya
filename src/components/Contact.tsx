import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const links = [
  { label: "LinkedIn", href: "https://linkedin.com/in/lavanya-uikey-680a86372" },
  { label: "GitHub", href: "https://github.com/lavanyath15-crypto" },
  { label: "Resume", href: "/Lavanya_Uikey_Resume.pdf" },
];

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <h2 className="section-heading">Contact</h2>
      <div className="contact-flex">
        <div className="contact-box">
          <h4>Email</h4>
          <p>
            <a href="mailto:lavanyath15@gmail.com" data-cursor="disable">
              lavanyath15@gmail.com
            </a>
          </p>
          <h4>Phone</h4>
          <p>
            <a href="tel:+919175129796" data-cursor="disable">
              +91 91751 29796
            </a>
          </p>
          <h4>Location</h4>
          <p>Pune, Maharashtra, India</p>
        </div>
        <div className="contact-box">
          <h4>Connect</h4>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              {link.label} <MdArrowOutward />
            </a>
          ))}
        </div>
        <div className="contact-box">
          <h3>
            Open to software engineering internships. Let's build something!
          </h3>
          <h5>
            <MdCopyright /> 2026 Lavanya Uikey
          </h5>
          <small>
            Based on a portfolio by{" "}
            <a href="https://www.moncy.dev" target="_blank" rel="noreferrer">
              Moncy Yohannan
            </a>
          </small>
        </div>
      </div>
    </div>
  );
};

export default Contact;
