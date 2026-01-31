import React from 'react';

const Certificates = () => {
  const certificates = [
    { name: 'Certified Ethical Hacker (CEH)', org: 'EC-Council' },
    { name: 'CompTIA Security+', org: 'CompTIA' },
    { name: 'MongoDB Node.js Developer', org: 'MongoDB University' },
    { name: 'Splunk Core Certified User', org: 'Splunk' }
  ];

  return (
    <section id="certificates" className="certificates section">
      <div className="container">
        <h2 className="section-title">Certificates</h2>
        <div className="certificates-grid">
          {certificates.map((cert, index) => (
            <div key={index} className="certificate-card">
              <div className="certificate-image-placeholder">
                {/* 
                  IMAGE INSTRUCTION:
                  Place certificate image in: src/assets/certificates/
                  Update src path or use placeholder below
                */}
                <img 
                  src={`/assets/certificates/cert-${index + 1}.jpg`} 
                  alt={cert.name}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<div class="placeholder-text">Certificate will be added soon</div>';
                  }}
                />
                <div className="placeholder-overlay">
                  <span>Certificate will be added soon</span>
                </div>
              </div>
              <div className="certificate-info">
                <h3 className="certificate-name">{cert.name}</h3>
                <p className="certificate-org">{cert.org}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;