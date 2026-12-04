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

  const dateStr = new Intl.DateTimeFormat('vi-VN', {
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
    topic: 'Cơ hội Thực tập / Fresher',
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
    `[${form.topic}] Từ ${form.name || 'Portfolio'}`,
  )}&body=${encodeURIComponent(
    `Họ tên: ${form.name}\nEmail: ${form.email}\n\nNội dung:\n${form.message}`,
  )}`;

  return (
    <section className="section shell" aria-labelledby="contact-heading" id="contact">
      <div className="section-heading section-heading-row">
        <div>
          <span className="section-eyebrow">Kết nối & Trao đổi</span>
          <h2 id="contact-heading">Liên hệ</h2>
          <p>
            Sẵn sàng trao đổi về cơ hội Thực tập / Fresher, dự án AI ứng dụng, hệ thống nhúng ESP32 hoặc phát triển web.
          </p>
        </div>
        <button className="button button-secondary no-print" type="button" onClick={copyPageUrl}>
          {copiedUrl ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
          {copiedUrl ? 'Đã sao chép link trang' : 'Sao chép link trang'}
        </button>
      </div>

      <div className="contact-grid">
        <div className="contact-column">
          <div className="presence-card">
            <div className="presence-head">
              <div>
                <span className="presence-label">Trạng thái hiện tại</span>
                <div className="presence-location">
                  <MapPinIcon size={15} />
                  <span>{profile.location}</span>
                </div>
              </div>
              <span className={`presence-badge ${clock.isWorkingHours ? 'is-online' : 'is-away'}`}>
                <span className="status-dot" aria-hidden="true" />
                {clock.isWorkingHours ? 'Đang trong giờ làm việc' : 'Ngoài giờ · Phản hồi sáng mai'}
              </span>
            </div>

            <div className="clock-display">
              <ClockIcon size={18} />
              <div>
                <strong className="clock-time">{clock.timeStr}</strong>
                <span className="clock-meta">{clock.dateStr} · GMT+7 (Giờ Việt Nam)</span>
              </div>
            </div>
          </div>

          <div className="channels-card">
            <span className="presence-label">Kênh liên hệ trực tiếp</span>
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
                  {copiedEmail ? 'Đã chép' : 'Sao chép'}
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
                  Gọi ngay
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
                    <strong>LinkedIn</strong> · Nguyễn Trọng Phát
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
              <h3>Đã chuẩn bị nội dung tin nhắn!</h3>
              <p>
                Cảm ơn <strong>{form.name || 'bạn'}</strong>. Bấm nút bên dưới để mở ứng dụng email và gửi trực tiếp tới{' '}
                <span className="lab-mono">{profile.email}</span>.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={mailtoHref}>
                  <MailIcon size={16} />
                  Mở trong ứng dụng Mail
                  <ExternalLinkIcon size={14} />
                </a>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', topic: 'Cơ hội Thực tập / Fresher', message: '' });
                  }}
                >
                  Soạn tin nhắn khác
                </button>
              </div>
            </div>
          ) : (
            <form className="inquiry-form" onSubmit={handleSubmit}>
              <div className="inquiry-head">
                <h3>Gửi lời nhắn nhanh</h3>
                <p>Điền thông tin để soạn nhanh email trao đổi công việc, dự án hoặc R&D.</p>
              </div>

              <div className="inquiry-pair">
                <label className="inquiry-field">
                  <span>Tên của bạn *</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Ví dụ: Minh Anh"
                    value={form.name}
                    onChange={handleChange}
                  />
                </label>

                <label className="inquiry-field">
                  <span>Email liên hệ *</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="ban@congty.vn"
                    value={form.email}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <label className="inquiry-field">
                <span>Chủ đề</span>
                <select name="topic" value={form.topic} onChange={handleChange}>
                  <option value="Cơ hội Thực tập / Fresher">Cơ hội Thực tập / Fresher</option>
                  <option value="Hợp tác dự án AI / Web">Hợp tác dự án AI / Web</option>
                  <option value="Trao đổi kỹ thuật Nhúng ESP32 / Mô phỏng">
                    Trao đổi kỹ thuật Nhúng ESP32 / Mô phỏng
                  </option>
                  <option value="Trao đổi khác">Trao đổi khác</option>
                </select>
              </label>

              <label className="inquiry-field">
                <span>Nội dung *</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Chia sẻ ngắn gọn về vị trí, dự án hoặc điều bạn muốn trao đổi..."
                  value={form.message}
                  onChange={handleChange}
                />
              </label>

              <div className="inquiry-footer">
                <span className="inquiry-hint">Chuyển trực tiếp qua {profile.email}</span>
                <button type="submit" className="button button-primary">
                  Tạo email gửi ngay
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
