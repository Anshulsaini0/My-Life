// src/components/Resume.jsx
import React from "react";
import "./Resume.css";

function Resume() {
  return (
    <div className="gow-resume">
      <header className="gow-header">
        <h1>ANSHUL SAINI</h1>
        <p>Sainianshul521@gmail.com | (+91) 9917004409</p>
        <div style={{ marginTop: "8px" }}>
          <a
            href="https://github.com/Anshulsaini0"
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginRight: "20px" }}
          >
            🔗 @Anshulsaini0
          </a>
          <a
            href="https://www.linkedin.com/in/Anshul-Saini1"
            target="_blank"
            rel="noopener noreferrer"
          >
            🔗 /Anshul-Saini1
          </a>
        </div>
      </header>

      <section className="gow-section">
        <h2>OBJECTIVE</h2>
        <p>
          Aspiring to innovate and create impactful technological solutions by blending modern frameworks, clean code practices, and emerging technologies. Committed to contributing to dynamic projects that drive digital transformation while fostering personal growth and advancing team collaboration.
        </p>
      </section>

      <section className="gow-section">
        <h2>EDUCATION</h2>
        <div className="gow-block">
          <strong>B.Tech (CSE)</strong> | Quantum University
          <span className="date">CGPA: 7.57 | (2021-2025)</span>
        </div>
        <div className="gow-block">
          <strong>XII (CBSE)</strong> | Dellmond International School
          <span className="date">60% | 2020</span>
        </div>
      </section>

      <section className="gow-section">
        <h2>SKILLS</h2>
        <div className="gow-technical">
          <ul>
            <li>Java</li>
            <li>HTML, CSS & JavaScript</li>
            <li>React</li>
            <li>Node.js</li>
            <li>Express.js</li>
            <li>MongoDB</li>
          </ul>
        </div>
      </section>

      <section className="gow-section">
        <h2>EXPERIENCE</h2>
        <div className="gow-block">
          <strong>Full Stack Development Intern</strong><br />
          Febtech IT Solutions Pvt. Ltd.<br />
          <span className="date-intern">August 2024 – November 2024</span>
          <ul>
            <li>Worked on full-stack development projects using modern web technologies</li>
            <li>Collaborated with teams to build real-world applications</li>
            <li>Gained hands-on experience in agile workflows and production-level problem solving</li>
          </ul>
        </div>
        <div className="gow-block">
          <strong>Java Programming Intern</strong><br />
          InternPe<br />
          <span className="date-intern">One Month</span>
          <ul>
            <li>Learned and practiced Java programming fundamentals</li>
            <li>Completed Java development projects and assignments</li>
          </ul>
        </div>
        <div className="gow-block">
          <strong>Java FullStack Development Course</strong><br />
          QSpiders, Delhi<br />
          <span className="date-intern">Enrolled</span>
          <ul>
            <li>Currently enrolled in comprehensive Java FullStack Development course</li>
            <li>Learning both front-end and back-end technologies</li>
          </ul>
        </div>
        <div className="gow-block">
          <strong>Basic Computer Course Certificate</strong><br />
          Jyoti Jan Kalyan Udhyog Prashikshan Sewa Sansthan<br />
          <span className="date-intern">Certificate Obtained</span>
        </div>
      </section>

      <section className="gow-section">
        <h2>PROJECTS</h2>
        <div className="gow-block">
          <strong>DropZone</strong> – MERN Stack
          <ul>
            <li>Designed and developed a full-stack web application using MongoDB, Express.js, React.js, and Node.js to enable efficient file-sharing and collaboration</li>
            <li>Implemented secure file upload/download features with backend APIs and integrated real-time updates for a seamless user experience</li>
          </ul>
        </div>
        <div className="gow-block">
          <strong>BeatsFlow Music</strong> – React.js
          <ul>
            <li>Built an interactive and user-friendly music player web application using ReactJS, incorporating dynamic playlists and audio controls</li>
            <li>Integrated modern React libraries to handle state management and ensure smooth playback functionalities across devices</li>
          </ul>
        </div>
        <div className="gow-block">
          <strong>Notely</strong> – HTML, CSS & JavaScript
          <ul>
            <li>Developed a note-taking web application with dynamic features like creating, editing, and deleting notes, ensuring responsiveness and cross-browser compatibility</li>
            <li>Wrote optimized JavaScript to handle user interactions efficiently while maintaining a clean and intuitive user interface</li>
          </ul>
        </div>
        <div className="gow-block">
          <strong>GreenWay</strong> – HTML & CSS
          <ul>
            <li>Designed and developed a visually appealing and responsive traveling website to provide an engaging user experience across devices</li>
            <li>Styled the website using modern CSS techniques, including Flexbox and Grid, for an organized and responsive design</li>
          </ul>
        </div>
      </section>

      <section className="gow-section">
        <h2>EXTRACURRICULAR ACHIEVEMENTS / HOBBIES</h2>
        <div className="gow-block">
          <ul>
            <li>Winner at the Inter-University Cricket championship at Quantum University</li>
            <li>Have been an active member of my school's cricket team for my time there</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default Resume;
