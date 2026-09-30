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
  // {
  //   id: 3,
  //   name: "URL Shortener",
  //   type: "Full-Stack",
  //   image: require("../images/url-shortener.png"),
  //   info: "A full-stack URL shortening application built with React.js for the frontend and Node.js with Express for the backend. It allows users to create shortened URLs and redirects them to the original destinations.",
  //   link: "https://url-shortener-app.vercel.app/",
  //   github: "https://github.com/sauravverma810/url-shortener",
  // },
  // {
  //   id: 3,
  //   name: "Responsive Calculator",
  //   type: "Frontend",
  //   image: require("../images/calculator.jpeg"),
  //   info: "A simple and responsive calculator web app built using HTML, CSS, and JavaScript. It performs basic arithmetic operations like addition, subtraction, and multiplication with a clean and user-friendly interface. The app is lightweight, easy to use, and works seamlessly across devices and screen sizes.",
  //   link: "https://caculator-five.vercel.app/",
  //   github: "https://github.com/sauravverma810/caculator",
  // },
  {
    id: 4,
    name: "Image Gallery",
    type: "Frontend",
    image: require("../images/Gallery1.png"),
    info: "This project is a fully responsive image gallery web application developed as part of my CodeAlpha Frontend Development Internship. It features category-based filtering, live search, animated image cards, and an interactive lightbox with navigation and download functionality. The UI is designed with a modern layout, smooth animations, and optimized performance for all screen sizes.",
    link: "https://image-gallery-gamma-liart.vercel.app/",
    github: "https://github.com/sauravverma810/Task1-image-gallery",
  },
  {
    id: 3,
    name: "URL Shortener",
    type: "Full-Stack",
    image: require("../images/url-shortener.png"),
    info: "A full-stack URL shortening application built with React.js for the frontend and Node.js with Express for the backend. It allows users to create shortened URLs and redirects them to the original destinations.",
    link: "https://url-shortener-app.vercel.app/",
    github: "https://github.com/sauravverma810/url-shortener",
  },
  // {
  //   id: 5,
  //   name: "Playing Cards UI",
  //   type: "Frontend",
  //   image: require("../images/playing.png"),
  //   info: "A simple and clean Playing Card UI built using only HTML and CSS. This project displays responsive playing cards with smooth design, shadows, and proper suits. It is ideal for practicing front-end styling and layout techniques.",
  //   link: "https://github.com/sauravverma810/Playing-Card",
  //   github: "https://github.com/sauravverma810/Playing-Card",
  // },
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
          <div className="projecttype">
            {project.type} Project
          </div>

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

