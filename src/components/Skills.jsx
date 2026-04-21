import React, { useEffect, useRef } from 'react';

const skillGroups = [
  {
    icon: 'fas fa-code',
    title: 'Frontend',
    tags: ['React JS', 'React Native', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Material UI', 'Responsive Design'],
  },
  {
    icon: 'fas fa-server',
    title: 'Backend',
    tags: ['Node.js', 'Express.js', 'REST API Development', 'Authentication (JWT)', 'API Design', 'Middleware'],
  },
  {
    icon: 'fas fa-database',
    title: 'Database',
    tags: ['MongoDB', 'Mongoose', 'Data Modeling', 'CRUD Operations'],
  },
  {
    icon: 'fas fa-layer-group',
    title: 'State & Data',
    tags: ['Redux', 'RTK Query', 'React Hook Form', 'State Management', 'REST API Integration', 'Axios / Fetch API'],
  },
  {
    icon: 'fas fa-mobile-alt',
    title: 'Tools & Mobile',
    tags: ['React Navigation', 'Mobile App Development', 'Git / GitHub', 'Component Architecture', 'Debugging', 'Performance Optimization', 'UI/UX Design'],
  },
];

const Skills = () => {
  const groupRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    groupRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills">
      <div className="container">
        <div className="section-label">02 — Skills</div>
        <h2 className="section-title">Tech Stack</h2>

        <div className="skills-categories">
          {skillGroups.map((group, i) => (
            <div
              key={i}
              className="skill-group"
              ref={(el) => (groupRefs.current[i] = el)}
            >
              <h3 className="skill-group-title">
                <i className={group.icon}></i> {group.title}
              </h3>
              <div className="skill-tags">
                {group.tags.map((tag, j) => (
                  <span key={j} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
