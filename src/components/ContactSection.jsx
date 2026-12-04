import { useEffect, useState } from 'react';
import {
  CheckIcon,
  ClockIcon,
  CopyIcon,
  ExternalLinkIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
} from './Icons.jsx';
import { profile } from '../data/content.js';

function getVietnamClock() {
  const now = new Date();
  const timeStr = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const dateStr = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Ho_Chi_Minh',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(now);

  const hour = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: 'numeric',
      hour12: false,
    }).format(now),
  );

  return {
    timeStr,
    dateStr,
    isWorkingHours: hour >= 8 && hour < 22,
  };
}

export default function ContactSection() {
  const [clock, setClock] = useState(getVietnamClock);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Internship / Fresher Role',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setClock(getVietnamClock());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  }

  async function copyPageUrl() {
    const cleanUrl = `${window.location.origin}${window.location.pathname}`;
    try {
      await navigator.clipboard.writeText(cleanUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2400);
    } catch {
      setCopiedUrl(false);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `[${form.topic}] From ${form.name || 'Portfolio'}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
  )}`;

  return (
    <section className="section shell" aria-labelledby="contact-heading" id="contact">
      <div className="section-heading section-heading-row">
        <div>
          <span className="section-eyebrow">Get in Touch</span>
          <h2 id="contact-heading">Contact</h2>
          <p>
            Open to AI Engineer Intern / Fresher roles, applied LLM & data engineering, ESP32 embedded systems, and web projects.
          </p>
        </div>
        <button className="button button-secondary no-print" type="button" onClick={copyPageUrl}>
          {copiedUrl ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
          {copiedUrl ? 'Link copied' : 'Copy page link'}
        </button>
      </div>

      <div className="contact-grid">
        <div className="contact-column">
          <div className="presence-card">
            <div className="presence-head">
              <div>
                <span className="presence-label">Current Presence</span>
                <div className="presence-location">
                  <MapPinIcon size={15} />
                  <span>{profile.location}</span>
                </div>
              </div>
              <span className={`presence-badge ${clock.isWorkingHours ? 'is-online' : 'is-away'}`}>
                <span className="status-dot" aria-hidden="true" />
                {clock.isWorkingHours ? 'Online · Active hours' : 'Offline · Replies tomorrow'}
              </span>
            </div>

            <div className="clock-display">
              <ClockIcon size={18} />
              <div>
                <strong className="clock-time">{clock.timeStr}</strong>
                <span className="clock-meta">{clock.dateStr} · GMT+7 (Vietnam Time)</span>
              </div>
            </div>
          </div>

          <div className="channels-card">
            <span className="presence-label">Direct Channels</span>
            <div className="channel-list">
              <div className="channel-row">
                <div className="channel-info">
                  <MailIcon size={16} />
                  <a href={`mailto:${profile.email}`} className="channel-value">
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="button button-secondary channel-action"
                  onClick={copyEmail}
                >
                  {copiedEmail ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="channel-row">
                <div className="channel-info">
                  <PhoneIcon size={16} />
                  <a href={`tel:${profile.phoneRaw}`} className="channel-value">
                    {profile.phone}
                  </a>
                </div>
                <a href={`tel:${profile.phoneRaw}`} className="button button-secondary channel-action">
                  Call
                </a>
              </div>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-link-card"
              >
                <span className="channel-info">
                  <GithubIcon size={17} />
                  <span>
                    <strong>GitHub</strong> · @{profile.username}
                  </span>
                </span>
                <ExternalLinkIcon size={15} />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-link-card"
              >
                <span className="channel-info">
                  <LinkedinIcon size={17} />
                  <span>
                    <strong>LinkedIn</strong> · Nguyen Trong Phat
                  </span>
                </span>
                <ExternalLinkIcon size={15} />
              </a>
            </div>
          </div>
        </div>

        <div className="inquiry-card">
          {submitted ? (
            <div className="inquiry-success" role="status">
              <div className="inquiry-success-icon">
                <CheckIcon size={24} />
              </div>
              <h3>Draft ready</h3>
              <p>
                Thanks, <strong>{form.name || 'there'}</strong>. Click below to open your email client and send directly to{' '}
                <span className="lab-mono">{profile.email}</span>.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={mailtoHref}>
                  <MailIcon size={16} />
                  Open in Mail App
                  <ExternalLinkIcon size={14} />
                </a>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', topic: 'Internship / Fresher Role', message: '' });
                  }}
                >
                  Write another
                </button>
              </div>
            </div>
          ) : (
            <form className="inquiry-form" onSubmit={handleSubmit}>
              <div className="inquiry-head">
                <h3>Send a Message</h3>
                <p>Fill out the details below to draft a direct inquiry email.</p>
              </div>

              <div className="inquiry-pair">
                <label className="inquiry-field">
                  <span>Your name *</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Alex Nguyen"
                    value={form.name}
                    onChange={handleChange}
                  />
                </label>

                <label className="inquiry-field">
                  <span>Email *</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <label className="inquiry-field">
                <span>Topic</span>
                <select name="topic" value={form.topic} onChange={handleChange}>
                  <option value="Internship / Fresher Role">Internship / Fresher Role</option>
                  <option value="AI / Web Collaboration">AI / Web Collaboration</option>
                  <option value="Embedded ESP32 / Simulation">Embedded ESP32 / Simulation</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </label>

              <label className="inquiry-field">
                <span>Message *</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Share a short note about the role, project, or timeline..."
                  value={form.message}
                  onChange={handleChange}
                />
              </label>

              <div className="inquiry-footer">
                <span className="inquiry-hint">Dispatches via {profile.email}</span>
                <button type="submit" className="button button-primary">
                  Draft Email
                  <SendIcon size={15} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
