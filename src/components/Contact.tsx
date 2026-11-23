import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:Lavanyath15@gmail.com" data-cursor="disable">
                Lavanyath15@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+919175129796" data-cursor="disable">
                +91 91751 29796
              </a>
            </p>
            <h4>Location</h4>
            <p style={{ color: "#adacac", marginTop: "3px", fontWeight: 300 }}>
              Pune, Maharashtra, India
            </p>
          </div>
          <div className="contact-box">
            <h4>Connect</h4>
            <a
              href="https://github.com/lavanyath15-crypto"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="mailto:Lavanyath15@gmail.com"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
            <a
              href="tel:+919175129796"
              data-cursor="disable"
              className="contact-social"
            >
              Direct Call <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Lavanya Uikey</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
