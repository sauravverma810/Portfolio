import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/sauravverma810",
    Icon: FaGithub,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/saurav-verma-fullstack",
    Icon: FaLinkedin,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/saurav_8925/",
    Icon: FaInstagram,
  },
  {
    name: "Code Play Instagram",
    url: "https://www.instagram.com/code_play8/",
    Icon: FaInstagram,
  },
];

export default function SocialLinks() {
  return (
    <nav
      className="social-links"
      aria-label="Saurav Verma social profiles"
    >
      {socialLinks.map(({ name, url, Icon }) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${name} profile`}
          title={name}
        >
          <Icon aria-hidden="true" />
          <span>{name}</span>
        </a>
      ))}
    </nav>
  );
}
