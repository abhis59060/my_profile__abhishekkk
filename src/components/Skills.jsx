import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Cyber Security',
      skills: ['Web Vulnerability Testing', 'OWASP Top 10', 'Burp Suite', 'Nmap', 'Linux', 'Network Basics', 'Splunk SIEM', 'VAPT & Security Reporting']
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT Authentication', 'RBAC', 'Bcrypt', 'REST APIs']
    },
    {
      title: 'Frontend',
      skills: ['React.js', 'HTML/CSS', 'JavaScript', 'Axios / Fetch', 'React Router']
    },
    {
      title: 'Tools',
      skills: ['Git & GitHub', 'Postman', 'VS Code', 'MongoDB Compass', 'Jira', 'Excel', 'Linux Tools']
    }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Technical Skills
        </motion.h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index} 
              className="skill-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <h3 className="skill-category-title">{category.title}</h3>
              <ul className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.li 
                    key={skillIndex} 
                    className="skill-item"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index * 0.1) + (skillIndex * 0.05) }}
                    whileHover={{ x: 5, color: 'var(--green)' }}
                  >
                    <span className="skill-arrow">▹</span> {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;