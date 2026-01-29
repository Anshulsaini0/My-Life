// src/components/Contact.jsx
import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  // ✅ This must be defined inside the component
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    const subject = encodeURIComponent("Portfolio Contact from " + name);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=Sainianshul521@gmail.com&su=${subject}&body=${body}`;
    window.open(gmailURL, "_blank");
  };




  return (
    <section className="contact-section">
      <h1 className="contact-heading"> OPEN TO OPPORTUNITIES </h1>

      <div className="contact-wrapper">
        <div className="intro-letter">
<p>Dear Recruiter / Viewer,</p>

<p>
  I'm Anshul Saini, a Full Stack Developer aspiring to innovate and create impactful technological solutions by blending modern frameworks, clean code practices, and emerging technologies. With expertise in Java, React, Node.js, and the MERN stack, I'm committed to contributing to dynamic projects that drive digital transformation.
</p>

<p>
  I'm seeking opportunities where I can contribute, learn, and grow while building efficient and scalable solutions.
</p>

<p>
  Feel free to reach out through this form or my contact details. I'm open to both remote and on-site roles.
</p>

<p>Sincerely,<br />Anshul Saini</p>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="How can I help you?"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit">Send Message</button>
        </form>
      </div>

      <div className="contact-details">
        <h2>Contact Info</h2>
        <p><strong>Name:</strong> Anshul Saini</p>
        <p><strong>Phone:</strong> (+91) 9917004409</p>
        <p><strong>Email:</strong> Sainianshul521@gmail.com</p>
        <p><strong>GitHub:</strong> <a href="https://github.com/Anshulsaini0" target="_blank" rel="noopener noreferrer">@Anshulsaini0</a></p>
        <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/Anshul-Saini1" target="_blank" rel="noopener noreferrer">/Anshul-Saini1</a></p>
      </div>
    </section>
  );
}

export default Contact;
