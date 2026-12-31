import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  MdArrowUpward,
  MdCheck,
  MdContentCopy,
  MdCopyright,
  MdEmail,
} from "react-icons/md";
import { TbNotes } from "react-icons/tb";
import { goTo } from "./Navbar";
import "./styles/Contact.css";

const email = "lavanyath15@gmail.com";

const links = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/lavanya-uikey-680a86372",
    icon: <FaLinkedinIn />,
  },
  {
    label: "GitHub",
    href: "https://github.com/lavanyath15-crypto",
    icon: <FaGithub />,
  },
  { label: "Resume", href: "/Lavanya_Uikey_Resume.pdf", icon: <TbNotes /> },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // The address is still visible and selectable.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-container">
        <p className="contact-tag reveal">Open to internships</p>
        <h2 className="contact-title reveal">
          Let's build <span>something</span> useful.
        </h2>
        <div className="contact-main reveal">
          <a
            className="contact-email"
            href={`mailto:${email}`}
            data-cursor="disable"
          >
            <MdEmail /> <span>{email}</span>
          </a>
          <button className="button" onClick={copyEmail} data-cursor="disable">
            {copied ? <MdCheck /> : <MdContentCopy />}
            <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
          </button>
        </div>
        <div className="contact-links reveal">
          {links.map(({ label, href, icon }) => (
            <a
              key={label}
              className="button"
              href={href}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
            >
              {icon} {label}
            </a>
          ))}
        </div>
        <footer className="contact-footer">
          <span>
            <MdCopyright /> 2026 Lavanya Uikey
          </span>
          <a href="tel:+919175129796" data-cursor="disable">
            +91 91751 29796
          </a>
          <span>Pune, Maharashtra, India</span>
          <a
            href="#landingDiv"
            data-cursor="disable"
            onClick={(e) => goTo(e, "#landingDiv")}
          >
            Back to top <MdArrowUpward />
          </a>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
