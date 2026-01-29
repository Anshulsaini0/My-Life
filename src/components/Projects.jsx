// src/components/Projects.jsx
import React from "react";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "DropZone",
      techStack: ["Mern Stack", "React.js", "Node.js", "MongoDB"],
      role: "Full Stack Developer",
      year: "2024",
      highlights: [
        "Developed a cloud storage web application with secure file upload/download features.",
        "Implemented user authentication and file management using JWT and MongoDB.",
        "Designed responsive UI with React.js ensuring seamless user experience across devices."
      ]
    },
    {
      title: "BeatsFlow",
      techStack: ["React.js", "CSS", "HTML5"],
      role: "UI Designer & Developer",
      year: "2024",
      highlights: [
        "Created a music streaming web app with dynamic playlists and user-friendly interface.",
        "Implemented responsive design principles for optimal viewing on various devices.",
        "Focused on intuitive navigation and engaging user experience."
      ]
    },
    {
      title: "Notely",
      techStack: ["React.js"],
      role: "Full Stack Developer",
      year: "2024",
      highlights: [
        "Built a note-taking web application with real-time synchronization and markdown support.",
        "Utilized React.js for frontend development ensuring a smooth and responsive UI.",
        "Implemented local storage and cloud sync features for data persistence."
      ]
    },
    {
      title: "Apple UI",
      techStack: ["HTML5", "CSS"],
      role: "Frontend Developer",
      year: "2025",
      highlights: [
        "Developed a replica of Apple's product pages focusing on clean design and usability.",
        "Implemented responsive layouts to ensure compatibility across devices.",
        "Emphasized visual aesthetics and user engagement through interactive elements."
      ]
    },
     {
      title: "AirBnB Clone",
      techStack: ["HTML5", "CSS"],
      role: "Frontend Developer",
      year: "2024",
      highlights: [
        "Developed a replica of AirBnB's homepage focusing on layout and design accuracy.",
        "Implemented responsive design to ensure accessibility across all devices.",
        "Focused on user engagement through interactive elements and clear navigation."
      ]
    }
  ];

  return (
    <section className="projects-section">
      <div className="projects-header">
        <h1> SELECTED PROJECTS </h1>
        <p className="subtitle">
          Selected works that demonstrate my expertise in frontend architecture,
          user experience, and full stack development.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-header">
              <h2>{project.title}</h2>
              <div className="meta">
                <span className="badge">{project.year}</span>
                <span className="role">{project.role}</span>
              </div>
            </div>

            <div className="tech-tags">
              {project.techStack.map((tech, i) => (
                <span className="tag" key={i}>{tech}</span>
              ))}
            </div>

            <ul className="highlights">
              {project.highlights.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
