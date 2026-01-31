import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-text">
          I am currently looking for opportunities in Cyber Security and Backend Development. 
          If you have a question or want to discuss potential roles, feel free to reach out.
        </p>
        <div className="contact-links">
          <a href="mailto:abhishek.tiwary@email.com" className="contact-link">
            <span className="contact-icon">📧</span>
            abhishek.tiwary@email.com
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="contact-link"
          >
            <span className="contact-icon">💻</span>
            GitHub
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="contact-link"
          >
            <span className="contact-icon">💼</span>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;