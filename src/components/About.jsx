import React from 'react';

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I am a developer with internship experience in both cybersecurity operations 
              and backend development. This combination gives me a unique perspective: 
              I write code with security built-in, not bolted-on.
            </p>
            <p>
              My work involves securing applications through proper authentication, 
              authorization, and input validation. I have hands-on experience with 
              vulnerability assessment, SIEM monitoring, and secure REST API development.
            </p>
            <p>
              I approach technical problems methodically—whether debugging a complex 
              backend issue or identifying security gaps in an application. I focus on 
              practical solutions that protect data and maintain system integrity.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">3+</span>
              <span className="stat-label">Internships</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Vulnerabilities Found</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">4</span>
              <span className="stat-label">Projects</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;