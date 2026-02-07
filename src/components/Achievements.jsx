import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Import achievement images
import ctf1 from '../assets/achievements/ctf-1.jpg';
import ctf2 from '../assets/achievements/ctf-2.jpg';
import ctf3 from '../assets/achievements/ctf-3.jpg';
import ctf4 from '../assets/achievements/ctf-4.jpg';
import rank1 from '../assets/achievements/ranking-1.jpg';
import workshop1 from '../assets/achievements/workshop-1.jpg';
import workshop2 from '../assets/achievements/workshop-2.png';
import event1 from '../assets/achievements/event-1.jpg';
import event2 from '../assets/achievements/event-2.jpg';
import training from '../assets/achievements/training-1.png';
import challenge1 from '../assets/achievements/challenge-1.png';
import challenge2 from '../assets/achievements/challenge-2.png';
import challenge3 from '../assets/achievements/challenge-3.jpg';
import challenge4 from '../assets/achievements/challenge-4.jpg';
const Achievements = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const achievements = [
    {
      id: 1,
      title: 'Hacker\'s Gambit – OWASP National Level CTF',
      category: 'CTF',
      date: '2025',
      description: 'Participated in Hacker\'s Gambit, an OWASP National Level Capture The Flag (CTF) competition focused on web security and ethical hacking challenges.',
      image: ctf1,
      color: '#00ff41'
    },
    {
      id: 2,
      title: 'RootCipher 2025 Event',
      category: 'CTF',
      date: '2025',
      description: 'Actively participated in the RootCipher 2025 – 2 Day Cybersecurity Event, demonstrating enthusiasm, curiosity, and practical skills in cybersecurity concepts and challenges.',
      image: ctf2,
      color: '#00ff41'
    },
    {
      id: 3,
      title: 'BYPASS CTF 2025 – Round 1',
      category: 'CTF',
      date: '2025',
      description: 'Participated in BYPASS CTF 2025 Round 1, a 36-hour national-level online Capture The Flag competition, focused on real-world cybersecurity and problem-solving skills.',
      image: ctf3,
      color: '#00ff41'
    },
    {
      id: 4,
      title: 'Capture The Flag – Shaastra 2026',
      category: 'CTF',
      date: '2026',
      description: 'Participated in the Capture The Flag (CTF) event of Shaastra 2026, conducted by IIT Madras, showcasing skills in cybersecurity, logical thinking, and ethical hacking.',
      image: ctf4,
      color: '#00ff41'
    },
    {
      id: 5,
      title: 'Top 10 Achievers – upGrad Campus',
      category: 'Academic Achievement',
      date: '2024',
      description: 'Recognized among the Top 10 Achievers at upGrad Campus for performance in Data Structures & Algorithms, demonstrating strong problem-solving and consistency.',
      image: rank1,
      color: '#ffbd2e'
    },
    {
      id: 6,
      title: 'Cyber Security Workshop – ASD Academy',
      category: 'Workshop',
      date: '2026',
      description: 'Completed a 1-day Cyber Security Workshop with ASD Academy, covering fundamentals of cybersecurity concepts, threats, and basic defensive practices.',
      image: workshop1,
      color: '#00ffff'
    },
    {
      id: 7,
      title: 'Full Stack Development Workshop – DUCAT',
      category: 'Workshop',
      date: '2025',
      description: 'Successfully completed a 1-Day Workshop on Full Stack Development conducted by DUCAT – The IT Training School, gaining practical exposure to full-stack concepts and modern web development workflow.',
      image: workshop2,
      color: '#00ffff'
    },
    {
      id: 8,
      title: 'Cybersecurity Bootcamp – ISEA & IIT Guwahati',
      category: 'Event',
      date: '2025',
      description: 'Participated in a 5-day Cybersecurity Bootcamp on Securing Wireless Communications, sponsored by ISEA and conducted in collaboration with IIT Guwahati, focusing on security awareness and applied cybersecurity concepts.',
      image: event1,
      color: '#ff0040'
    },
    {
      id: 9,
      title: 'Army Day Celebrations – 2026 (Indian Army)',
      category: 'Event',
      date: '2026',
      description: 'Actively participated in Army Day Celebrations – 2026, including Army Day Parade, Shaurya Sandhya, and Know Your Army & Weapon Display, organised by the Indian Army, gaining exposure to military discipline, professionalism, and advanced defence systems.',
      image: event2,
      color: '#ff0040'
    },
    {
      id: 10,
      title: 'Student SOC Program – Microsoft',
      category: 'Cybersecurity Training',
      date: '2025',
      description: 'Completed Student SOC Program – Foundations Training by Microsoft, covering Security Operations Center basics, incident monitoring, alerts, and foundational blue-team concepts.',
      image: training,
      color: '#ff00ff'
    },
    {
      id: 11,
      title: '3-Day Wireshark Challenge – HAXCAMP',
      category: 'Cybersecurity Challenge',
      date: '2025',
      description: 'Successfully completed a 3-Day Wireshark Challenge, gaining hands-on experience in network traffic analysis, packet inspection, and basic network forensics using Wireshark.',
      image: challenge1,
      color: '#ff00ff'
    },
    {
      id: 12,
      title: '3-Days Splunk SIEM Challenge – HAXCAMP',
      category: 'Cybersecurity Challenge',
      date: '2025',
      description: 'Successfully completed a 3-Days Splunk SIEM Challenge, learning log analysis, SIEM fundamentals, alert investigation, and security monitoring workflows using Splunk.',
      image: challenge2,
      color: '#ff00ff'
    },
    {
      id: 13,
      title: '3-Days Dark Web Monitoring Challenge',
      category: 'Cybersecurity Challenge',
      date: '2025',
      description: 'Successfully completed a 3-Days Dark Web Monitoring Challenge, focusing on dark web threat monitoring, data leak identification, basic threat intelligence analysis, and understanding real-world cybersecurity monitoring workflows.',
      image: challenge3,
      color: '#ff00ff'
    },
    {
      id: 14,
      title: '3-Days Phishing Analysis Challenge',
      category: 'Cybersecurity Challenge',
      date: '2025',
      description: 'Successfully completed a 3-Days Phishing Analysis Challenge, gaining hands-on experience in identifying phishing emails, analyzing malicious links and attachments, understanding common phishing techniques, and learning practical methods used by security teams to detect and respond to phishing threats.',
      image: challenge4,
      color: '#ff00ff'
    }
  ];

  const categories = ['All', 'CTF', 'Cybersecurity Challenge', 'Workshop', 'Event', 'Academic Achievement', 'Cybersecurity Training'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredAchievements = activeCategory === 'All' 
    ? achievements 
    : achievements.filter(a => a.category === activeCategory);

  // Get category color
  const getCategoryColor = (category) => {
    const colors = {
      'CTF': '#00ff41',
      'Cybersecurity Challenge': '#ff00ff',
      'Workshop': '#00ffff',
      'Event': '#ff0040',
      'Academic Achievement': '#ffbd2e',
      'Cybersecurity Training': '#ff00ff'
    };
    return colors[category] || '#00ff41';
  };

  return (
    <section id="achievements" className="achievements section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Achievements & Participation
        </motion.h2>

        {/* Category Filter */}
        <div className="achievement-filters">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ 
                borderColor: activeCategory === cat ? getCategoryColor(cat) : 'var(--lightest-navy)',
                color: activeCategory === cat ? getCategoryColor(cat) : 'var(--slate)'
              }}
            >
              {cat === 'All' ? '[ALL]' : cat.toUpperCase()}
            </motion.button>
          ))}
        </div>

        {/* Achievements Grid */}
        <motion.div 
          className="achievements-grid"
          layout
        >
          <AnimatePresence>
            {filteredAchievements.map((item, index) => (
              <motion.div
                key={item.id}
                className="achievement-card hacker-border"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedImage(item)}
              >
                {/* Fixed Image Container */}
                <div className="achievement-image-wrapper">
                  <div 
                    className="achievement-image-container"
                    style={{ borderColor: item.color }}
                  >
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="achievement-image"
                      onError={(e) => {
                        e.target.src = `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="250"%3E%3Crect width="400" height="250" fill="%230f1419"/%3E%3Ctext x="50%25" y="50%25" fill="${encodeURIComponent(item.color)}" text-anchor="middle" font-family="monospace" font-size="14"%3E${item.title.substring(0, 20)}...%3C/text%3E%3C/svg%3E`;
                      }}
                    />
                    {/* Overlay with View Button */}
                    <div className="achievement-overlay">
                      <motion.div 
                        className="view-btn"
                        whileHover={{ scale: 1.1 }}
                      >
                        <span className="view-icon">🔍</span>
                        <span>VIEW_EVIDENCE</span>
                      </motion.div>
                    </div>
                    {/* Security Badge */}
                    <div className="security-badge" style={{ background: item.color }}>
                      {item.category === 'CTF' ? '🚩' : 
                       item.category === 'Workshop' ? '🔧' :
                       item.category === 'Event' ? '📅' :
                       item.category === 'Academic Achievement' ? '🏆' :
                       item.category === 'Cybersecurity Training' ? '🎓' :
                       item.category === 'Cybersecurity Challenge' ? '⚔️' : '✓'}
                    </div>
                  </div>
                  {/* Terminal Header */}
                  <div className="achievement-terminal-header">
                    <span className="ach-term-dot"></span>
                    <span className="ach-term-title">ACHIEVEMENT_{String(item.id).padStart(3, '0')}.DAT</span>
                  </div>
                </div>

                <div className="achievement-content">
                  <span 
                    className="achievement-category"
                    style={{ color: item.color, borderColor: item.color }}
                  >
                    [{item.category.toUpperCase()}]
                  </span>
                  <h3 className="achievement-title">{item.title}</h3>
                  <div className="achievement-meta">
                    <span className="achievement-date">📅 {item.date}</span>
                    <span className="achievement-id">ID: {String(item.id).padStart(4, '0')}</span>
                  </div>
                  <p className="achievement-desc">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredAchievements.length === 0 && (
          <div className="no-achievements">
            <p>⚠️ NO_DATA_FOUND_IN_THIS_CATEGORY</p>
          </div>
        )}

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div 
              className="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <motion.div 
                className="lightbox-content"
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                transition={{ type: "spring", damping: 25 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  className="close-btn"
                  onClick={() => setSelectedImage(null)}
                >
                  ✕
                </button>
                
                {/* Modal Header */}
                <div className="lightbox-header">
                  <h3>🔒 CLASSIFIED_DOCUMENT</h3>
                  <p> clearance_level: PUBLIC</p>
                </div>

                <div className="lightbox-image-container">
                  <img 
                    src={selectedImage.image} 
                    alt={selectedImage.title}
                    className="lightbox-image"
                  />
                </div>

                <div className="lightbox-info">
                  <h3>{selectedImage.title}</h3>
                  <div className="lightbox-meta">
                    <span style={{ color: selectedImage.color }}>[{selectedImage.category.toUpperCase()}]</span>
                    <span>📅 {selectedImage.date}</span>
                  </div>
                  <p>{selectedImage.description}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Achievements;