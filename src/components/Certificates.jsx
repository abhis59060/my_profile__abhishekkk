import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Import certificate images
import cert1 from '../assets/certificates/cert-1.jpg';
import cert2 from '../assets/certificates/cert-2.jpg';
import cert3 from '../assets/certificates/cert-3.jpg';
import cert4 from '../assets/certificates/cert-4.jpg';
import cert5 from '../assets/certificates/cert-5.jpg';
import cert6 from '../assets/certificates/cert-6.jpg';
import cert7 from '../assets/certificates/cert-7.png';
import cert8 from '../assets/certificates/cert-8.jpg';
import cert9 from '../assets/certificates/cert-9.jpg';
import cert10 from '../assets/certificates/cert-10.jpg';
import cert11 from '../assets/certificates/cert-11.jpg';
import cert12 from '../assets/certificates/cert-12.jpg';
import cert13 from '../assets/certificates/cert-13.jpg';
const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  // EASY TO ADD: Just copy paste object and update details
  const certificates = [
    {
      id: 1,
      name: 'Data Structures and Algorithms',
      org: 'upGrad Campus',
      date: 'December 2022',
      image: cert1,
      credential: 'f8b2cae03-e8a6-4733-8ce9-11aadf986733',
      status: 'Active'
    },
    {
      id: 2,
      name: 'C Language',
      org: 'Naresh i Technologies',
      date: 'October 2021',
      image: cert2,
      credential: ' ',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Cyber Crisis Management with NIST CSF 2.0',
      org: 'LinkedIn Learning',
      date: '2024',
      image: cert3,
      credential: '1805901a305c9b24e8650fb099df5cba92e2ddc3d46e5948a2c867804c26e68',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Cyber Security 101',
      org: 'TryHackMe',
      date: 'June 2025',
      image: cert4,
      credential: 'THM-HFK9G9WQT',
      status: 'Active'
    },
    {
      id: 5,
      name: 'Pre Security',
      org: 'TryHackMe',
      date: 'January 2025',
      image: cert5,
      credential: 'THM-JHAOFW2MDW',
      status: 'Active'
    },
    {
      id: 6,
      name: 'Introduction to Cyber Security',
      org: 'TryHackMe',
      date: 'January 2025',
      image: cert6,
      credential: 'THM-PX0GXLBYC4',
      status: 'Active'
    },
    {
      id: 7,
      name: 'SQL Injection Attacks',
      org: 'EC-Council',
      date: 'November 2024',
      image: cert7,
      credential: '372085',
      status: 'Active'
    },
    {
      id: 8,
      name: 'Data Structures & Algorithms (DSA) for Campus Placements',
      org: 'ExcelR EdTech Pvt. Ltd.',
      date: 'September 2024',
      image: cert8,
      credential: '96470 / EXCELR / EDL / 11092024',
      status: 'Active'
    },
    {
      id: 9,
      name: 'Python Essentials 1',
      org: 'Cisco Networking Academy',
      date: 'January 2025',
      image: cert9,
      credential: '',
      status: 'Active'
    },
    {
      id: 10,
      name: 'Introduction to Cyber Security',
      org: 'Cisco Networking Academy',
      date: 'October 2024',
      image: cert10,
      credential: '',
      status: 'Active'
    },
    {
      id: 11,
      name: 'Practical Cybersecurity for IT Professionals',
      org: 'LinkedIn Learning',
      date: 'October 2024',
      image: cert11,
      credential: '15cfed160ee50867bb5444dfd6a02ce5d38430d3cbfa148e5fdf26abc3167a1',
      status: 'Active'
    },
    {
      id: 12,
      name: 'Enhancing Soft Skills and Personality',
      org: 'NPTEL',
      date: 'April 2025',
      image: cert12,
      credential: 'NPTEL25HS87S947401816',
      status: 'Active'
    },
    {
      id: 13,
      name: 'Consumer Psychology',
      org: 'NPTEL',
      date: 'September 2025',
      image: cert13,
      credential: 'NPTEL25HS194S637400711',
      status: 'Active'
    },

  ];

  return (
    <section id="certificates" className="certificates section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Certificates
        </motion.h2>

        {/* Certificate Counter */}
        <div className="cert-counter">
          <span className="counter-number">{certificates.length}</span>
          <span className="counter-label">Certifications Earned</span>
        </div>
        
        <div className="certificates-grid">
          {certificates.map((cert, index) => (
            <motion.div 
              key={cert.id} 
              className="certificate-card hacker-border"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedCert(cert)}
            >
              {/* Certificate Image */}
              <div className="cert-image-wrapper">
                <div className="cert-image-container">
                  <img 
                    src={cert.image} 
                    alt={cert.name}
                    className="cert-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `
                        <div class="cert-fallback">
                          <span class="fallback-icon">📜</span>
                          <span class="fallback-text">${cert.name}</span>
                          <small>Click to add image</small>
                        </div>
                      `;
                    }}
                  />
                  {/* Overlay */}
                  <div className="cert-overlay">
                    <motion.div 
                      className="verify-btn"
                      whileHover={{ scale: 1.1 }}
                    >
                      <span>🔍</span>
                      <span>VERIFY</span>
                    </motion.div>
                  </div>
                </div>
                {/* Terminal Header */}
                <div className="cert-terminal-header">
                  <span className="cert-dot"></span>
                  <span className="cert-filename">CERT_{String(cert.id).padStart(3, '0')}.PDF</span>
                </div>
              </div>

              <div className="certificate-info">
                <div className="cert-header-row">
                  <span className="cert-badge">{cert.org.substring(0, 3).toUpperCase()}</span>
                  <span className="cert-date">{cert.date}</span>
                </div>
                <h3 className="certificate-name">{cert.name}</h3>
                <p className="certificate-org">{cert.org}</p>
                <div className="cert-meta">
                  <span className="cert-credential">ID: {cert.credential}</span>
                  <span className="cert-status" style={{ color: '#00ff41' }}>● {cert.status}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add Certificate Button (Easy to add more) */}
        {/* <div className="add-cert-note">
          <p>💡 To add more certificates, simply edit the <code>certificates</code> array in <code>Certificates.jsx</code></p>
        </div> */}
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div 
            className="cert-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div 
              className="cert-modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="modal-close" 
                onClick={() => setSelectedCert(null)}
              >
                ✕
              </button>

              <div className="cert-modal-header">
                <div className="cert-icon-large">🏆</div>
                <div>
                  <h3>{selectedCert.name}</h3>
                  <p>{selectedCert.org}</p>
                </div>
              </div>

              <div className="cert-modal-image">
                <img 
                  src={selectedCert.image} 
                  alt={selectedCert.name}
                  onError={(e) => {
                    e.target.src = `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="400"%3E%3Crect width="600" height="400" fill="%230f1419"/%3E%3Ctext x="50%25" y="45%25" fill="%2300ff41" text-anchor="middle" font-family="monospace" font-size="18"%3E${selectedCert.name}%3C/text%3E%3Ctext x="50%25" y="55%25" fill="%238b92b9" text-anchor="middle" font-family="monospace" font-size="14"%3E${selectedCert.org}%3C/text%3E%3C/svg%3E`;
                  }}
                />
              </div>

              <div className="cert-modal-details">
                <div className="detail-row">
                  <span>Organization</span>
                  <span>{selectedCert.org}</span>
                </div>
                <div className="detail-row">
                  <span>Issue Date</span>
                  <span>{selectedCert.date}</span>
                </div>
                <div className="detail-row">
                  <span>Credential ID</span>
                  <span className="credential-id">{selectedCert.credential}</span>
                </div>
                <div className="detail-row">
                  <span>Status</span>
                  <span style={{ color: '#00ff41' }}>● {selectedCert.status}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;