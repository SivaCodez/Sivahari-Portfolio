import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const EMAIL = 'itzmesivahariratheesh@gmail.com';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <article className="content-panel">
      <header className="panel-header">
        <h2 className="panel-title">Contact</h2>
        <div className="title-underline" />
      </header>

      <div className="contact-box">
        <p className="contact-lead">
          Open to learning opportunities, collaborations, and conversations around software
          development and AI.
        </p>

        <div className="contact-actions">
          <a href={`mailto:${EMAIL}`} className="btn btn-primary">
            {EMAIL}
          </a>
          <button type="button" className="btn btn-secondary" onClick={handleCopy}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? 'Copied!' : 'Copy Email'}</span>
          </button>
        </div>

        <div className="contact-links">
          <a
            href="https://github.com/SivaCodez"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link mono"
          >
            GitHub &nearr;
          </a>
          <a
            href="https://www.linkedin.com/in/sivahari-ratheesh-805a49427"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link mono"
          >
            LinkedIn &nearr;
          </a>
        </div>
      </div>
    </article>
  );
}
