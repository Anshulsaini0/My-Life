// src/components/About.jsx
import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1> ABOUT ME </h1>

        <div className="about-step">
          <p>
            Hello! I’m <strong>Anshul Saini</strong>, a passionate B.Tech student specializing in Computer Science. I’m driven by how digital tools transform our world — and how I can be part of that change.
          </p>
        </div>

        <div className="about-step">
          <p>
            I am a Java Full Stack Developer (Fresher) currently undergoing training at QSpiders. I have strong knowledge of Core Java, OOPs concepts, HTML, CSS, JavaScript, React.js, and basic backend development.
          </p>
        </div>

        <div className="about-step">
          <p>
            During my internship at <strong>Feb Tech</strong>,I worked on multiple frontend projects including Notely, a React-based note-taking application that allows users to create, edit, and delete notes with efficient state management; BeatPulse, a music player web application developed using HTML, CSS, and JavaScript with features like play/pause and track switching; and DropZone, a React-based file upload and sharing application supporting drag-and-drop functionality and secure file handling.
          </p>
        </div>

        <div className="about-step">
          
        </div>

        <div className="about-step">
          <p>
            Along with my internship experience, I have completed several projects during my QSpiders training, such as a secure MERN stack file-sharing application with login and role-based access, a React portfolio website, and UI projects inspired by Apple and Airbnb designs
          </p>
        </div>

        <div className="about-step">
          <p>
            Through these experiences, I have developed strong skills in component-based development, responsive UI design, state management, and real-world problem solving, and I am now seeking an entry-level frontend or full stack developer role where I can grow and contribute effectively.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
