import { Link } from 'react-router-dom';
import LegacyBadge from '../components/LegacyBadge.jsx';
import ContactForm from '../components/ContactForm.jsx';

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <LegacyBadge label="Available for work" />
        <h1>Hi, I'm a developer who builds for the web.</h1>
        <p>
          This portfolio is built with React, React Router, CSS Modules and Sass, and deployed on
          Vercel. Replace this text with your own story.
        </p>
        <div className="hero__actions">
          <Link to="/projects" className="btn">
            See my projects
          </Link>
          <a href="#contact" className="btn btn--ghost">
            Get in touch
          </a>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Tell me about your idea — I usually reply within a couple of days.</p>
        <ContactForm />
      </section>
    </div>
  );
}

