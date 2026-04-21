import React, { useEffect, useRef } from 'react';

const About = () => {
  const statRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    statRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: '3+', label: 'Years Experience' },
    { number: '20+', label: 'Projects Built' },
    { number: '20+', label: 'Skills' },
    { number: '∞', label: 'Passion for Code' },
  ];

  return (
    <section id="about">
      <div className="container">
        <div className="section-label">01 — About</div>
        <h2 className="section-title">Who I Am</h2>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm a passionate and self-driven{' '}
              <strong> React JS, &amp; React Native Developer</strong>
              {' '}currently working at <strong>Syncglob Pvt Ltd</strong> in Sri
              Ganganagar, Rajasthan, since <strong>April 2023</strong>.
            </p>
            <p>
              I build scalable full-stack web applications using{' '}
              <strong>MongoDB</strong>, <strong>Express.js</strong>,{' '}
              <strong>React.js</strong>, and <strong>Node.js</strong>, along
              with developing high-performance mobile apps using{' '}
              <strong>React Native</strong>.
            </p>
            <p>
              My strengths lie in building responsive UI, designing efficient
              APIs, writing clean and maintainable code, and solving real-world
              problems. I'm always eager to learn, grow, and take on new
              challenges.
            </p>
            <p>
              I have completed my{' '}
              <strong>M.Sc (Computer Science) (2021 - 2023)</strong>, and I
              actively work on improving both frontend and backend development
              skills.
            </p>
          </div>

          <div className="about-stats">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="stat-card"
                ref={(el) => (statRefs.current[i] = el)}
              >
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
