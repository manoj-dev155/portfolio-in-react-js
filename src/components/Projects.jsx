import React, { useEffect, useRef } from 'react';

const projects = [
  {
    img: 'projects/healthBuddy.png',
    alt: 'Uncurl Health',
    link: 'https://play.google.com/store/apps/details?id=com.livingscopehealth.uncurl&pcampaignid=web_share',
    type: 'Mobile App',
    tech: 'React Native',
    title: 'Uncurl Health',
    titleColor: '#d1007f',
    desc: 'A holistic health app evaluating well-being from symptoms, hospital records, test reports, medications, genetic risks, and lifestyle choices.',
  },
  {
    img: 'projects/businessOnBot.png',
    alt: 'Business On Bot',
    link: 'https://play.google.com/store/apps/details?id=com.businessonbotv2',
    type: 'Mobile App',
    tech: 'React Native',
    title: 'Business On Bot',
    titleColor: '#286156',
    desc: 'BusinessOnBot helps D2C brands drive sales and manage customer support on WhatsApp, Instagram and Email. Easily set up your WhatsApp shop, run attribution-based campaigns, and chat with customers in real-time using our powerful support inbox.',
  },
  {
    img: 'projects/petVesta.png',
    alt: 'Pet Vests',
    link: 'https://play.google.com/store/apps/details?id=com.petvesta',
    type: 'Mobile App',
    tech: 'React Native',
    title: 'Pet Vesta',
    titleColor: '#f39200',
    desc: 'Petvesta All-in-one Focus PetVesta Pet Services – Simplify your pet parent life! Shop our premium selection of pet products, book grooming, walks, and find unique pet experiences. Everything your furry friend needs!',
  },
  {
    img: 'projects/kojyto.png',
    alt: 'Kojyto',
    link: 'https://play.google.com/store/apps/details?id=com.kojyto',
    type: 'Mobile App',
    tech: 'React Native',
    title: 'Kojyto',
    titleColor: '#6a59fa',
    desc: 'Kojyto Innovative method based on cognitive science. Quizzes for each chapter - middle and high school. Fast, effective, and long-lasting memorization. Modern, colorful, and attractive design REFEREES. Inspired by the world of teenagers',
  },
  {
    img: 'projects/chefs.png',
    alt: 'Chefs',
    link: 'https://play.google.com/store/apps/details?id=com.chefs876',
    type: 'Mobile App',
    tech: 'React Native',
    title: 'Chefs876',
    titleColor: '#b82626',
    desc: 'A cooking companion app that helps users discover, customize, and save recipes. It offers a wide range of meal options including breakfast, lunch, dinner, juices, and shakes, making cooking simple and enjoyable.',
  },
  {
    img: 'projects/onion.png',
    alt: 'Onion AI',
    link: 'https://onionai.app/',
    type: 'Mobile App',
    tech: 'React Native',
    title: 'Onion AI',
    titleColor: '#2fb7a4',
    desc: 'AI-powered health education platform providing conversational explanations of medical terms, symptom insights, and reliable health resources.',
  },
  {
    img: 'projects/vital.png',
    alt: 'Vital Hero',
    link: 'https://play.google.com/store/apps/details?id=com.gesundheitsheld.mobile&pcampaignid=web_share',
    type: 'Mobile App',
    tech: 'React Native',
    title: 'Vital Hero',
    titleColor: '#89c145',
    desc: 'Health and fitness app promoting healthy lifestyles through personalized programs, activity tracking, and gamified challenges with social impact.',
  },
  {
    img: 'projects/construction.png',
    alt: 'Job Sites',
    link: 'https://con.viqgroup.com/auth/login',
    types: [
      { type: 'Web Platform', tech: 'React JS' },
      { type: 'Mobile App', tech: 'React Native' },
    ],
    title: 'Job Sites',
    titleColor: '#737fcb',
    desc: 'Web-based platform managing construction site operations with role-based access control for Welders, Detailers, Estimators, and Fabrication teams.',
  },
];

const Projects = () => {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects">
      <div className="container">
        <div className="section-label">03 — Work</div>
        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              key={i}
              className="project-card"
              ref={(el) => (cardRefs.current[i] = el)}
            >
              <div className="project-image">
                <img src={project.img} alt={project.alt} loading="lazy" />
                <div className="project-overlay">
                  <a
                    href={project.link}
                    className="overlay-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project <i className="fas fa-external-link-alt"></i>
                  </a>
                </div>
              </div>
              <div className="project-info">
                <div className="project-meta">
                  {project.types ? (
                    project.types.map((t, j) => (
                      <React.Fragment key={j}>
                        <span className="project-type">{t.type}</span>
                        <span className="project-tech">{t.tech}</span>
                      </React.Fragment>
                    ))
                  ) : (
                    <>
                      <span className="project-type">{project.type}</span>
                      <span className="project-tech">{project.tech}</span>
                    </>
                  )}
                </div>
                <h3 className="project-title" style={{ color: project.titleColor }}>
                  {project.title}
                </h3>
                <p className="project-desc">{project.desc}</p>
                <a
                  href={project.link}
                  className="project-link"
                  style={{ color: project.titleColor }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Check Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
