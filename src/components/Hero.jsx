import React, { useEffect, useState } from 'react';

const Hero = () => {
  const [nameText, setNameText] = useState('');
  const [roleText, setRoleText] = useState('');
  const [nameDone, setNameDone] = useState(false);

  const fullName = 'ManoJ Kumar.';
  const fullRole = 'Software Developer';

  useEffect(() => {
    let i = 0;
    const nameInterval = setInterval(() => {
      if (i < fullName.length) {
        setNameText(fullName.substring(0, i + 1));
        i++;
      } else {
        clearInterval(nameInterval);
        setNameDone(true);
      }
    }, 80);
    return () => clearInterval(nameInterval);
  }, []);

  useEffect(() => {
    if (!nameDone) return;
    let j = 0;
    const roleInterval = setInterval(() => {
      if (j < fullRole.length) {
        setRoleText(fullRole.substring(0, j + 1));
        j++;
      } else {
        clearInterval(roleInterval);
      }
    }, 80);
    return () => clearInterval(roleInterval);
  }, [nameDone]);

  return (
    <section id="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="line greeting">
            <span className="func">Namaste</span>
            <span className="bracket">()</span>
            <span className="semi">;</span> I'm
          </span>
          <span className="name" id="name">
            {nameText}
            {!nameDone && <span className="cursor-text"></span>}
          </span>
        </h1>
        <p className="hero-subtitle" id="role">
          {roleText}
          {nameDone && roleText.length < fullRole.length && <span className="cursor-text"></span>}
        </p>
        <p className="hero-desc">
          Highly skilled Frontend Developer with 3+ years of experience in React
          Native and 1.5+ years in React.js, delivering robust, scalable, and
          high-performance mobile and web applications. Expertise in
          cross-platform development, API integration, and advanced state
          management using Redux. Adept at building reusable components,
          optimizing performance, and collaborating with cross-functional teams
          to deliver seamless, user-centric solutions. Strong command of modern
          JavaScript, responsive design principles, and Agile methodologies.
          Committed to continuous improvement, clean code practices, and
          leveraging the latest technologies to create impactful digital
          experiences.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            View Work <i className="fas fa-arrow-right"></i>
          </a>
          <a href="#contact" className="btn btn-ghost">Let's Talk</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit-container">
          <div className="orbit-ring ring-1"></div>
          <div className="orbit-ring ring-2"></div>

          {/* Ring 1 icons */}
          <div className="orbit-icon ri1 i1">
            <img src="icons/react.svg" alt="React" width="28" height="28" />
          </div>
          <div className="orbit-icon ri1 i2">
            <img src="icons/reactNative.svg" alt="React Native" width="28" height="28" />
          </div>
          <div className="orbit-icon ri1 i3">
            <img src="icons/nodejs.svg" alt="Node" width="28" height="28" />
          </div>
          <div className="orbit-icon ri1 i4">
            <img src="icons/mongodb.svg" alt="MongoDB" width="28" height="28" />
          </div>

          {/* Ring 2 icons */}
          <div className="orbit-icon ri2 i5">
            <img src="icons/github.svg" alt="Github" width="28" height="28" />
          </div>
          <div className="orbit-icon ri2 i6">
            <img src="icons/express.svg" alt="Express" width="28" height="28" />
          </div>
          <div className="orbit-icon ri2 i7">
            <img src="icons/redux.svg" alt="Redux" width="28" height="28" />
          </div>
          <div className="orbit-icon ri2 i8">
            <img src="icons/next.svg" alt="Next.js" width="28" height="28" />
          </div>

          <div className="orbit-core">
            <img src="projects/me.png" alt="me" className="orbit-core-img" />
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator">
        <span>Scroll</span>
        <i className="fas fa-chevron-down"></i>
      </a>
    </section>
  );
};

export default Hero;
