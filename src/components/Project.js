import React from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import "../Css/Project.css";

const projects = [
  {
    id: 1,
    name: "Personal Portfolio Website",
    type: "Frontend",
    image: require("../images/portfolio.png"),
    info: "A personal and responsive portfolio website built using React.js. It includes multiple sections such as Home, About, Projects, Experience, Achievements, Memories, and Contact to showcase my skills, work, and personal journey. The portfolio features a clean UI, reusable components, and smooth performance across all devices and screen sizes.",
    link: "https://saurav-portfolio-ten.vercel.app/",
    github: "https://github.com/sauravverma810/saurav-portfolio",
  },
  {
    id: 2,
    name: "Shivalik Redesign Website",
    type: "Frontend",
    image: require("../images/shivalik.png"),
    info: "A modern React.js redesign of the Shivalik College website with responsive UI and structured campus sections.",
    link: "https://shivalik-redesign-sooty.vercel.app/",
    github: "https://github.com/sauravverma810/shivalik-redesign",
  },
  {
    id: 3,
    name: "Medixon",
    type: "Full-Stack",
    image: require("../images/Medixon.png"),
    info: "A responsive hospital and healthcare website built with React.js, Vite, and Tailwind CSS. It includes Home, About, Services, and Contact pages along with sections for Centres of Excellence, Specialist Doctors, Hospital Stats, and a Find Office section. Patients can book appointments through a validated form (name, contact details, date, time, department, and health concern), and the data is stored in a Supabase database. Smooth Framer Motion scroll animations and a mobile-friendly layout complete the experience.",
    link: "https://medixon-six.vercel.app/", // TODO: replace with live Vercel/Netlify link once deployed
    github: "https://github.com/sauravverma810/Medixon",
  },
  {
    id: 4,
    name: "URL Shortener",
    type: "Full-Stack",
    image: require("../images/url-shortener.png"),
    info: "A full-stack URL shortening application built with React.js for the frontend and Node.js with Express for the backend. It allows users to create shortened URLs and redirects them to the original destinations.",
    link: "https://url-shortener-app.vercel.app/",
    github: "https://github.com/sauravverma810/url-shortener",
  },
  {
    id: 5,
    name: "Playing Cards UI",
    type: "Frontend",
    image: require("../images/playing.png"),
    info: "A simple and clean Playing Card UI built using only HTML and CSS. This project displays responsive playing cards with smooth design, shadows, and proper suits. It is ideal for practicing front-end styling and layout techniques.",
    link: "https://playing-card.vercel.app/",
    github: "https://github.com/sauravverma810/Playing-Card",
  },
];

function Project() {
  return (
    <div className="Projectsection">
      {projects.map((project) => (
        <div className="projectcard" key={project.id}>
          {/* Project Image */}
          <div className="projectimage">
            <img src={project.image} alt={project.name} />
          </div>

          {/* Project Info */}
          <div className="projectinfo">
            <h3>{project.name}</h3>
            <p>{project.info}</p>
          </div>

          {/* Project Type Badge */}
          <div className="projecttype">{project.type} Project</div>

          {/* Buttons */}
          <div className="buttonssection">
            <a
              className="visitsitelink"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              Visit <FaExternalLinkAlt />
            </a>

            <a
              className="visitsitelink"
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <FaGithub />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Project;