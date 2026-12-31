import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { MdEmail, MdCall } from "react-icons/md";
import { TbNotes } from "react-icons/tb";
import "./styles/SocialIcons.css";

const icons = [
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
  { label: "Email", href: "mailto:lavanyath15@gmail.com", icon: <MdEmail /> },
  { label: "Phone", href: "tel:+919175129796", icon: <MdCall /> },
];

const SocialIcons = () => {
  return (
    <div className="icons-section">
      <div className="social-icons">
        {icons.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            data-cursor="disable"
          >
            {icon}
          </a>
        ))}
      </div>
      <a
        className="resume-button"
        href="/Lavanya_Uikey_Resume.pdf"
        target="_blank"
        rel="noreferrer"
        data-cursor="disable"
      >
        RESUME <TbNotes />
      </a>
    </div>
  );
};

export default SocialIcons;
