import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import profilePic from '../assets/profile.png';
// Resume import - make sure file exists in src/assets/resume.pdf
import resumePDF from '../assets/resume.pdf';

const Hero = () => {
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [pdfError, setPdfError] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  // Check if PDF loaded successfully
  const handlePdfError = () => {
    setPdfError(true);
  };

  return (
    <section id="home" className="hero">
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Terminal Header */}
        <motion.div className="terminal-header" variants={itemVariants}>
          <span className="terminal-btn red"></span>
          <span className="terminal-btn yellow"></span>
          <span className="terminal-btn green"></span>
          <span className="terminal-title">root@abhishek:~</span>
        </motion.div>

        {/* Profile Section */}
        <motion.div className="hero-profile-section" variants={itemVariants}>
          <div className="profile-pic-container">
            <motion.div 
              className="profile-pic-wrapper"
              whileHover={{ scale: 1.05 }}
              animate={{ 
                boxShadow: ["0 0 20px rgba(0,255,65,0.2)", "0 0 40px rgba(0,255,65,0.4)", "0 0 20px rgba(0,255,65,0.2)"]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <img 
                src={profilePic} 
                alt="Abhishek Tiwary" 
                className="profile-pic"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div class="profile-fallback">AT</div>';
                }}
              />
              <div className="online-status">
                <span className="status-pulse"></span>
                <span className="status-text">ONLINE</span>
              </div>
            </motion.div>
            <div className="profile-ring"></div>
          </div>
        </motion.div>

        <motion.p className="hero-greeting terminal-cursor" variants={itemVariants}>
          <span className="prompt">$</span> whoami
        </motion.p>
        
        <motion.h1 className="hero-name glitch" variants={itemVariants} data-text="Abhishek Tiwary">
          Abhishek Tiwary
        </motion.h1>
        
        <motion.div className="hero-typing" variants={itemVariants}>
          <span className="prompt">&gt;</span>
          <TypeAnimation
            sequence={[
              'Cyber Security Specialist',
              2000,
              'Backend Developer',
              2000,
              'Penetration Tester',
              2000,
              'MERN Stack Developer',
              2000,
            ]}
            wrapper="span"
            speed={50}
            className="typing-text"
            repeat={Infinity}
          />
          <span className="cursor">_</span>
        </motion.div>
        
        <motion.p className="hero-description" variants={itemVariants}>
          <span className="comment">//</span> I identify vulnerabilities before attackers do. 
          Building secure systems with MERN stack and ethical hacking mindset.
        </motion.p>
        
        <motion.div className="hero-cta" variants={itemVariants}>
          <motion.a 
            href="#projects" 
            className="btn btn-hacker"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0,255,65,0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="btn-icon">▶</span>
            ./initiate_projects.sh
          </motion.a>
          
          <motion.a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-hacker-outline"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="btn-icon">⌘</span>
            github --connect
          </motion.a>
          
          <motion.a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-hacker-outline"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="btn-icon">◉</span>
            linkedin --network
          </motion.a>
        </motion.div>

        {/* System Info with Resume */}
        <motion.div className="system-info" variants={itemVariants}>
          <div className="info-line">
            <span className="info-label">[STATUS]</span>
            <span className="info-value">AVAILABLE_FOR_HIRE</span>
          </div>
          <div className="info-line">
            <span className="info-label">[LOCATION]</span>
            <span className="info-value">INDIA</span>
          </div>
          <div className="info-line">
            <span className="info-label">[CLEARANCE]</span>
            <span className="info-value access-granted">█ ACCESS_GRANTED</span>
          </div>
          
          {/* RESUME LINE */}
          <div className="info-line resume-line">
            <span className="info-label">[RESUME]</span>
            <div className="resume-actions">
              <motion.button 
                className="view-resume-btn"
                onClick={() => {
                  setShowResumeModal(true);
                  setPdfError(false);
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>👁</span> VIEW
              </motion.button>
              <span className="divider">|</span>
              <motion.a 
                href={resumePDF}
                download="Abhishek_Tiwary_Resume.pdf"
                className="download-resume-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>⬇</span> DOWNLOAD
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Resume Modal - FIXED */}
      <AnimatePresence>
        {showResumeModal && (
          <motion.div 
            className="resume-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowResumeModal(false)}
          >
            <motion.div 
              className="resume-modal-content"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="modal-close" 
                onClick={() => setShowResumeModal(false)}
              >
                ✕
              </button>
              
              <div className="resume-modal-header">
                <span className="doc-icon">📄</span>
                <div>
                  <h3>RESUME_ABHISHEK_TIWARY.PDF</h3>
                  <p>Last Updated: January 2025</p>
                </div>
              </div>

              {/* PDF Preview - FIXED */}
              <div className="resume-preview">
                {!pdfError ? (
                  <iframe 
                    src={`${resumePDF}#toolbar=1&navpanes=0&scrollbar=1`}
                    title="Resume Preview"
                    className="resume-iframe"
                    onError={handlePdfError}
                    type="application/pdf"
                  />
                ) : null}
                
                {/* Fallback / Error State */}
                <div className={`preview-fallback ${pdfError ? 'show' : ''}`}>
                  <div className="fallback-icon">⚠️</div>
                  <h4>PDF Preview Not Available</h4>
                  <p>Your browser doesn't support PDF preview or file not found.</p>
                  <div className="fallback-actions">
                    <a 
                      href={resumePDF}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="open-tab-btn"
                    >
                      🌐 Open in New Tab
                    </a>
                    <a 
                      href={resumePDF}
                      download="Abhishek_Tiwary_Resume.pdf"
                      className="download-btn-fallback"
                    >
                      ⬇ Download PDF
                    </a>
                  </div>
                </div>
              </div>

              <div className="resume-modal-footer">
                <button 
                  className="close-btn"
                  onClick={() => setShowResumeModal(false)}
                >
                  Close
                </button>
                <a 
                  href={resumePDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="open-tab-btn-small"
                >
                  Open in Tab
                </a>
                <a 
                  href={resumePDF}
                  download="Abhishek_Tiwary_Resume.pdf"
                  className="download-btn"
                >
                  <span>⬇</span> Download PDF
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;