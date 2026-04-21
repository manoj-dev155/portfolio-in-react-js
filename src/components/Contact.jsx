import React, { useEffect, useRef, useState } from 'react';

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    title: '',
    name: '',
    email: '',
    message: '',
  });
  const [btnState, setBtnState] = useState('idle'); // idle | sending | sent | error

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const els = document.querySelectorAll('.contact-info, #contact-form');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendMail = (e) => {
    e.preventDefault();
    setBtnState('sending');

    const emailjs = window.emailjs;
    if (!emailjs) {
      alert('EmailJS not loaded.');
      setBtnState('idle');
      return;
    }

    emailjs.init('ftmbtlFZ4wOUSG39S');

    const params = {
      name: formData.name,
      title: formData.title,
      email: formData.email,
      message: formData.message,
    };

    emailjs.send('service_2a7jixl', 'template_ps82jt3', params).then(
      () => {
        setBtnState('sent');
        setTimeout(() => {
          setBtnState('idle');
          setFormData({ title: '', name: '', email: '', message: '' });
        }, 2500);
      },
      () => {
        alert('Failed to send email. Please try again.');
        setBtnState('idle');
      }
    );
  };

  const getBtnContent = () => {
    if (btnState === 'sending') return <><i className="fas fa-spinner fa-spin"></i> Sending...</>;
    if (btnState === 'sent') return <><i className="fas fa-check"></i> Message Sent!</>;
    return <>Send Message <i className="fas fa-paper-plane"></i></>;
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-label">04 — Contact</div>
        <h2 className="section-title">Let's Work Together</h2>

        <div className="contact-grid">
          <div className="contact-info">
            <p className="contact-intro">
              Have a project in mind or want to collaborate? I'd love to hear
              from you. Send a message and I'll get back as soon as possible.
            </p>
            <div className="contact-links">
              <a href="mailto:manoj.sain699@gmail.com" className="contact-item">
                <div className="contact-icon"><i className="fas fa-envelope"></i></div>
                <div>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">manoj.sain699@gmail.com</span>
                </div>
              </a>
              <a
                href="https://github.com/manoj-dev155/port-folio"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-icon"><i className="fab fa-github"></i></div>
                <div>
                  <span className="contact-label">GitHub</span>
                  <span className="contact-value">manoj-kumar</span>
                </div>
              </a>
              <a
                href="https://www.linkedin.com/in/manoj-kumar-ab3146237/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-icon"><i className="fab fa-linkedin"></i></div>
                <div>
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">manoj-kumar</span>
                </div>
              </a>
            </div>
          </div>

          <form id="contact-form" ref={formRef} onSubmit={sendMail}>
            <div className="form-group">
              <input
                type="text"
                id="title"
                name="title"
                placeholder="Subject"
                required
                value={formData.title}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                name="name"
                id="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Your Email"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                id="message"
                placeholder="Your Message"
                required
                rows="5"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button
              type="submit"
              id="send-button"
              disabled={btnState === 'sending'}
            >
              {getBtnContent()}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
