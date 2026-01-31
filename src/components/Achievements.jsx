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
import training from '../assets/achievements/Training-1.png';
import challenge1 from '../assets/achievements/Challenge-1.png';
import challenge2 from '../assets/achievements/Challenge-2.png';

const Achievements = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const achievements = [
    {
      id: 1,
      title: 'Hacker’s Gambit – OWASP National Level CTF',
      category: 'CTF',
      date: '2025',
      description: 'Participated in Hacker’s Gambit, an OWASP National Level Capture The Flag (CTF) competition focused on web security and ethical hacking challenges.',
      image: ctf1
    },
   
    {
      id: 2,
      title: 'RootCipher 2025 Event',
      category: 'CTF',
      date: '2025',
      description: 'Actively participated in the RootCipher 2025 – 2 Day Cybersecurity Event, demonstrating enthusiasm, curiosity, and practical skills in cybersecurity concepts and challenges.',
      image: ctf2
    },
     {
      id: 3,
      title: 'BYPASS CTF 2025 – Round 1',
      category: 'CTF',
      date: '2025',
      description: 'Participated in BYPASS CTF 2025 Round 1, a 36-hour national-level online Capture The Flag competition, focused on real-world cybersecurity and problem-solving skills.',
      image: ctf3
    },
    {
      id: 4,
      title: 'Capture The Flag – Shaastra 2026',
      category: 'CTF',
      date: '2026',
      description: 'Participated in the Capture The Flag (CTF) event of Shaastra 2026, conducted by IIT Madras, showcasing skills in cybersecurity, logical thinking, and ethical hacking.',
      image: ctf4
    },
    {
      id: 5,
      title: 'Top 10 Achievers – upGrad Campus',
      category: 'Academic Achievement',
      date: '2024',
      description: 'Recognized among the Top 10 Achievers at upGrad Campus for performance in Data Structures & Algorithms, demonstrating strong problem-solving and consistency.',
      image: rank1
    },
    {
      id: 6,
      title: 'Cyber Security Workshop – ASD Academy',
      category: 'Workshop',
      date: '2026',
      description: 'Completed a 1-day Cyber Security Workshop with ASD Academy, covering fundamentals of cybersecurity concepts, threats, and basic defensive practices.',
      image: workshop1
    },
    {
      id: 7,
      title: 'Full Stack Development Workshop – DUCAT',
      category: 'Workshop',
      date: '2025',
      description: 'Successfully completed a 1-Day Workshop on Full Stack Development conducted by DUCAT – The IT Training School, gaining practical exposure to full-stack concepts and modern web development workflow.',
      image: workshop2
    },
    {
      id: 8,
      title: 'Cybersecurity Bootcamp – ISEA & IIT Guwahati Collaboration',
      category: 'Event',
      date: '2025',
      description: 'Participated in a 5-day Cybersecurity Bootcamp on Securing Wireless Communications, sponsored by ISEA and conducted in collaboration with IIT Guwahati, focusing on security awareness and applied cybersecurity concepts.',
      image: event1
    },
    {
      id: 9,
      title: '🇮🇳 Army Day Celebrations – 2026 (Indian Army)',
      category: 'Event',
      date: '2026',
      description: 'Actively participated in Army Day Celebrations – 2026, including Army Day Parade, Shaurya Sandhya, and Know Your Army & Weapon Display, organised by the Indian Army, gaining exposure to military discipline, professionalism, and advanced defence systems.',
      image: event2
    },
     {
      id: 10,
      title: 'Student SOC Program – Foundations Training (Microsoft)',
      category: 'Cybersecurity Training',
      date: '2025',
      description: 'Completed Student SOC Program – Foundations Training by Microsoft, covering Security Operations Center basics, incident monitoring, alerts, and foundational blue-team concepts.',
      image: training
    },
    {
      id: 11,
      title: 'Student SOC Program – Foundations Training (Microsoft)',
      category: 'Cybersecurity Challenge',
      date: '2025',
      description: 'Completed Student SOC Program – Foundations Training by Microsoft, covering Security Operations Center basics, incident monitoring, alerts, and foundational blue-team concepts.',
      image: challenge1
    },
    {
      id: 12,
      title: 'Student SOC Program – Foundations Training (Microsoft)',
      category: 'Cybersecurity Challenge',
      date: '2025',
      description: 'Completed Student SOC Program – Foundations Training by Microsoft, covering Security Operations Center basics, incident monitoring, alerts, and foundational blue-team concepts.',
      image: challenge2
    },
    
  ];

  const categories = ['All', 'CTF', 'Hackathon', 'Cybersecurity Challenge', 'Workshop', 'Event', 'Academic Achievement','Cybersecurity Training'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredAchievements = activeCategory === 'All' 
    ? achievements 
    : achievements.filter(a => a.category === activeCategory);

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
            >
              {cat}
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
                className="achievement-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedImage(item)}
              >
                <div className="achievement-image-container">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="achievement-image"
                  />
                  <div className="achievement-overlay">
                    <div className="view-icon">🔍</div>
                  </div>
                </div>
                <div className="achievement-content">
                  <span className="achievement-category">{item.category}</span>
                  <h3 className="achievement-title">{item.title}</h3>
                  <p className="achievement-date">{item.date}</p>
                  <p className="achievement-desc">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredAchievements.length === 0 && (
          <div className="no-achievements">
            <p>No achievements found in this category.</p>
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
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  className="close-btn"
                  onClick={() => setSelectedImage(null)}
                >
                  ✕
                </button>
                <img 
                  src={selectedImage.image} 
                  alt={selectedImage.title}
                  className="lightbox-image"
                />
                <div className="lightbox-info">
                  <h3>{selectedImage.title}</h3>
                  <p>{selectedImage.description}</p>
                  <span className="lightbox-date">{selectedImage.date}</span>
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
