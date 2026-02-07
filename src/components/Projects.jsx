import React from 'react';
import { motion } from 'framer-motion';
// Import images
import networkAnalyzer from '../assets/projects/network-analyzer.png';
import vulnScanner from '../assets/projects/vuln-scanner.png';
import fileEncrypt from '../assets/projects/file-encrypt.png';
import internDashboard from '../assets/projects/intern-dashboard.jpg';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Network Traffic Analyzer',
      problem: 'Makes packet analysis easy using UI instead of CLI tools.',
      description: 'A web-based tool to analyze PCAP/PCAPNG files with visual dashboards.',
      tech: ['React', 'Python', 'PCAP', 'Chart.js'],
      image: networkAnalyzer,
      color: '#00ff41'
    },
    {
      id: 2,
      title: 'Web Vulnerability Scanner',
      problem: 'Helps identify security weaknesses before attackers.',
      description: 'Automated scanner for SQL injection, XSS, open redirects.',
      tech: ['React', 'Node.js', 'MongoDB', 'Python'],
      image: vulnScanner,
      color: '#ff0040'
    },
    {
      id: 3,
      title: 'File Encryption Tool',
      problem: 'Protects sensitive data from unauthorized access.',
      description: 'Secure file handling with cryptographic algorithms.',
      tech: ['React', 'Python', 'Cryptography'],
      image: fileEncrypt,
      color: '#00ffff'
    },
    {
      id: 4,
      title: 'Student Intern Dashboard',
      problem: 'Replaces manual tracking with secure RBAC system.',
      description: 'Internship management with role-based access control.',
      tech: ['Node.js', 'Express', 'MongoDB', 'JWT'],
      image: internDashboard,
      color: '#ffbd2e'
    }
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Featured Projects
        </motion.h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id} 
              className="project-card hacker-border"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              {/* Image Container - Fixed Size */}
              <div className="project-image-wrapper">
                <div className="project-image-container">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="project-image"
                    onError={(e) => {
                      e.target.src = `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="250"%3E%3Crect width="400" height="250" fill="%230f1419"/%3E%3Ctext x="50%25" y="50%25" fill="%2300ff41" text-anchor="middle" font-family="monospace" font-size="16"%3E${project.title}%3C/text%3E%3C/svg%3E`;
                    }}
                  />
                  {/* Overlay */}
                  <div className="project-overlay">
                    <div className="project-badges">
                      <span className="status-badge">● ACTIVE</span>
                      <span className="secure-badge">🔒 SECURE</span>
                    </div>
                  </div>
                </div>
                {/* Terminal Header */}
                <div className="image-terminal-header">
                  <span className="term-dot red"></span>
                  <span className="term-dot yellow"></span>
                  <span className="term-dot green"></span>
                  <span className="term-title">{project.title.toLowerCase().replace(/\s+/g, '_')}.exe</span>
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <div className="project-problem">
                  <span className="problem-label">[TARGET]</span>
                  {project.problem}
                </div>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag" style={{ borderColor: project.color, color: project.color }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;