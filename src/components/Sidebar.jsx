import { useState } from 'react';
import { Mail, GraduationCap, Calendar, Sun, Moon, Github, Linkedin } from 'lucide-react';

export default function Sidebar({ theme, onToggleTheme }) {
  const [contactsOpen, setContactsOpen] = useState(false);

  return (
    <aside className="sidebar" id="sidebar">
      <div className="sidebar-top">
        <div className="portrait-stage">
          <div className="portrait-illumination" aria-hidden="true" />
          <img
            src="https://portfolio-one-delta-13.vercel.app/assets/sivahari-profile.png"
            alt="Sivahari Ratheesh"
            className="sidebar-portrait"
          />
        </div>

        <div className="identity-block">
          <h1 className="sidebar-name">Sivahari Ratheesh</h1>
          <p className="role-badge mono">CSE Fresher | Problem Solver | Code Architect</p>
        </div>

        <div className="sidebar-controls">
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle dark and light theme"
            title="Toggle theme"
            type="button"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="sidebar-toggle-btn mono"
            type="button"
            aria-expanded={contactsOpen}
            onClick={() => setContactsOpen((prev) => !prev)}
          >
            {contactsOpen ? 'Hide Contacts' : 'Show Contacts'}
          </button>
        </div>
      </div>

      <div className={`sidebar-details ${contactsOpen ? 'open' : ''}`}>
        <div className="separator" />
        <ul className="contact-info-list">
          <li className="contact-info-item">
            <div className="icon-box">
              <Mail size={16} />
            </div>
            <div>
              <span className="info-label mono">EMAIL</span>
              <a href="mailto:itzmesivahariratheesh@gmail.com" className="info-value">
                itzmesivahariratheesh@gmail.com
              </a>
            </div>
          </li>
          <li className="contact-info-item">
            <div className="icon-box">
              <GraduationCap size={16} />
            </div>
            <div>
              <span className="info-label mono">INSTITUTION</span>
              <span className="info-value">Amal Jyothi College of Engineering, Kanjirapally</span>
            </div>
          </li>
          <li className="contact-info-item">
            <div className="icon-box">
              <Calendar size={16} />
            </div>
            <div>
              <span className="info-label mono">STATUS</span>
              <span className="info-value">B.Tech CSE • Sem 1</span>
            </div>
          </li>
        </ul>

        <div className="separator" />
        <div className="sidebar-socials">
          <a
            href="https://github.com/SivaCodez"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/sivahari-ratheesh-805a49427"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="mailto:itzmesivahariratheesh@gmail.com"
            className="social-icon-link"
            aria-label="Email"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </aside>
  );
}
