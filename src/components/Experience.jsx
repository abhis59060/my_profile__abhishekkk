import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Import internship documents
import cyartOffer from '../assets/internships/cyart-offer.jpg';
import asdCertificate from '../assets/internships/asd-certificate.jpg';
import hacktifyCertificate from '../assets/internships/hacktify-certificate.jpg';

const Experience = () => {
  const [selectedDoc, setSelectedDoc] = useState(null);

  const experiences = [
    {
      id: 1,
      role: 'Cyber Security Intern',
      company: 'CyArt Tech (Remote)',
      duration: 'Nov 2025 – Present',
      points: [
        'Security monitoring using Splunk SIEM',
        'Log analysis, alert triage, and incident investigation',
        'Monitoring network traffic for anomalies'
      ],
      document: {
        type: 'Offer Letter',
        image: cyartOffer,
        label: 'View Offer Letter',
        icon: '📄',
        color: '#00ff41'
      }
    },
    {
      id: 2,
      role: 'Cyber Security Intern',
      company: 'ASD Cyber Security',
      duration: 'May 2025 – Aug 2025',
      points: [
        'Security testing on student dashboard application',
        'RBAC implementation and security audit',
        'Secure REST API development and review'
      ],
      document: {
        type: 'Certificate',
        image: asdCertificate,
        label: 'View Certificate',
        icon: '🏆',
        color: '#ffbd2e'
      }
    },
    {
      id: 3,
      role: 'Cyber Security & Penetration Testing Intern',
      company: 'Hacktify Cyber Security',
      duration: 'Mar 2025',
      points: [
        'Identified 10+ high and critical vulnerabilities',
        'Created detailed VAPT reports with PoC and remediation steps',
        'Web application security testing using OWASP methodology'
      ],
      document: {
        type: 'Certificate',
        image: hacktifyCertificate,
        label: 'View Certificate',
        icon: '🏆',
        color: '#00ffff'
      }
    }
  ];

  return (
    <section id="experience" className="experience section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Experience
        </motion.h2>
        
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id} 
              className="experience-item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="experience-header">
                <div className="exp-header-top">
                  <h3 className="experience-role">{exp.role}</h3>
                  <span className="experience-duration">{exp.duration}</span>
                </div>
                <span className="experience-company">{exp.company}</span>
              </div>
              
              <ul className="experience-points">
                {exp.points.map((point, pointIndex) => (
                  <li key={pointIndex} className="experience-point">
                    <span className="point-bullet">▹</span>
                    {point}
                  </li>
                ))}
              </ul>

              {/* Document Button */}
              {exp.document && (
                <div className="experience-doc">
                  <motion.button
                    className="doc-btn"
                    onClick={() => setSelectedDoc(exp.document)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{ 
                      borderColor: exp.document.color,
                      color: exp.document.color 
                    }}
                  >
                    <span className="doc-icon">{exp.document.icon}</span>
                    <span className="doc-text">{exp.document.label}</span>
                    <span className="doc-arrow">→</span>
                  </motion.button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Document Modal - FIXED */}
      <AnimatePresence>
        {selectedDoc && (
          <motion.div 
            className="doc-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDoc(null)}
          >
            <motion.div 
              className="doc-modal-content"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ 
                type: "spring",
                stiffness: 300,
                damping: 25
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                className="modal-close" 
                onClick={() => setSelectedDoc(null)}
                aria-label="Close document"
              >
                ✕
              </button>
              
              {/* Header */}
              <div 
                className="doc-header"
                style={{ borderColor: selectedDoc.color }}
              >
                <div className="doc-icon-large">{selectedDoc.icon}</div>
                <div className="doc-title-wrap">
                  <h3>{selectedDoc.type}</h3>
                  <p>{selectedDoc.label}</p>
                </div>
              </div>

              {/* Image Container - FIXED SIZE */}
              <div className="doc-image-wrapper">
                <div className="doc-image-container">
                  <img 
                    src={selectedDoc.image} 
                    alt={selectedDoc.label}
                    className="doc-full-image"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600"%3E%3Crect width="800" height="600" fill="%230f1419"/%3E%3Ctext x="50%25" y="50%25" fill="${encodeURIComponent(selectedDoc.color)}" text-anchor="middle" dy=".3em" font-family="monospace" font-size="20"%3E${selectedDoc.type}%3C/text%3E%3Ctext x="50%25" y="55%25" fill="%238b92b9" text-anchor="middle" font-family="monospace" font-size="14"%3EImage not available%3C/text%3E%3C/svg%3E`;
                    }}
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="doc-footer">
                <button 
                  className="close-doc-btn"
                  onClick={() => setSelectedDoc(null)}
                  style={{ 
                    borderColor: selectedDoc.color,
                    color: selectedDoc.color 
                  }}
                >
                  Close Document
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;