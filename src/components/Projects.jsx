import React from 'react';
import { motion } from 'framer-motion';
// Import images properly for Vite
import networkAnalyzer from '../assets/projects/network-analyzer.jpg';
import vulnScanner from '../assets/projects/vuln-scanner.jpg';
import fileEncrypt from '../assets/projects/file-encrypt.jpg';
import internDashboard from '../assets/projects/intern-dashboard.jpg';

const Projects = () => {
  const projects = [
    {
      title: 'Network Traffic Analyzer',
      problem: 'Makes packet analysis easy using UI instead of CLI tools.',
      description: 'A web-based tool to analyze PCAP/PCAPNG files with visual dashboards for network traffic inspection.',
      tech: ['React', 'Python (Flask)', 'PCAP Processing', 'Chart.js'],
      role: 'Full Frontend + Backend Development',
      image: networkAnalyzer
    },
    {
      title: 'Web Vulnerability Scanner',
      problem: 'Helps identify security weaknesses before attackers.',
      description: 'Automated scanner that detects SQL injection, XSS, open redirects, and insecure headers in web applications.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Python Scripts'],
      role: 'Full-stack Development + Security Testing',
      image: vulnScanner
    },
    {
      title: 'File Encryption & Decryption Tool',
      problem: 'Protects sensitive data from unauthorized access.',
      description: 'Secure file handling application using cryptographic algorithms to encrypt and decrypt files with password protection.',
      tech: ['React', 'Python', 'Cryptography Libraries'],
      role: 'Full-stack Development',
      image: fileEncrypt
    },
    {
      title: 'Student Intern Dashboard (RBAC)',
      problem: 'Replaces manual tracking with a secure system.',
      description: 'Internship management system with role-based access control, secure authentication, and audit logging.',
      tech: ['Node.js', 'Express', 'MongoDB', 'JWT', 'RBAC', 'Bcrypt'],
      role: 'Backend Development + Web Pentesting',
      image: internDashboard
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.645, 0.045, 0.355, 1] 
      }
    }
  };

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
        
        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              className="project-card"
              variants={cardVariants}
              whileHover={{ y: -10 }}
            >
              <div className="project-image-container">
                <motion.img 
                  src={project.image} 
                  alt={project.title}
                  className="project-image"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="project-overlay">
                  <div className="project-links">
                    <motion.button 
                      className="project-btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Code
                    </motion.button>
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-problem">
                  <strong>Problem Solved:</strong> {project.problem}
                </p>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <motion.span 
                      key={techIndex} 
                      className="tech-tag"
                      whileHover={{ scale: 1.1, backgroundColor: 'var(--green)', color: 'var(--navy)' }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
                <p className="project-role">
                  <strong>Role:</strong> {project.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;