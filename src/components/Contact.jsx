import { useReveal } from '../hooks/useReveal';
import styles from './Contact.module.css';

const CONTACT_ITEMS = [
  {
    icon: <PhoneIcon />,
    label: 'Call Us',
    value: '+91 98100 00000',
    href: 'tel:+919810000000',
  },
  {
    icon: <MailIcon />,
    label: 'Email Us',
    value: 'enquiry@delhifinancial.in',
    href: 'mailto:enquiry@delhifinancial.in',
  },
  {
    icon: <MapPinIcon />,
    label: 'Visit Us',
    value: '14, Connaught Place, New Delhi – 110001',
    href: 'https://maps.google.com',
  },
];

export function Contact() {
  const leftRef  = useReveal();
  const rightRef = useReveal();

  return (
    <section className={styles.section} id="contact">
      {/* Subtle background texture */}
      <div className={styles.bgAccent} aria-hidden />

      <div className={`container ${styles.inner}`}>
        {/* Left — Info */}
        <div ref={leftRef} className={`${styles.infoCol} reveal-slide-left`}>
          <p className={styles.preLabel}>Get in Touch</p>
          <h2 className={styles.title}>
            Let's Start a<br />
            <em>Conversation</em>
          </h2>
          <p className={styles.lead}>
            Whether you're planning for retirement, growing your wealth, or simply looking for
            clarity — our advisors are here to help you navigate every step with confidence.
          </p>

          <ul className={styles.contactList}>
            {CONTACT_ITEMS.map(({ icon, label, value, href }) => (
              <li key={label} className={styles.contactItem}>
                <span className={styles.contactIcon} aria-hidden>{icon}</span>
                <div>
                  <span className={styles.contactLabel}>{label}</span>
                  <a href={href} className={`${styles.contactValue} gold-link`}>{value}</a>
                </div>
              </li>
            ))}
          </ul>

          {/* Business hours */}
          <div className={styles.hours}>
            <span className={styles.hoursTitle}>Business Hours</span>
            <span className={styles.hoursRow}>Mon – Fri &nbsp;·&nbsp; 9:00 AM – 6:00 PM</span>
            <span className={styles.hoursRow}>Saturday &nbsp;·&nbsp; 10:00 AM – 2:00 PM</span>
          </div>
        </div>

        {/* Right — Form */}
        <div ref={rightRef} className={`${styles.formCol} reveal-slide-right`}>
          <form
            className={styles.form}
            onSubmit={(e) => e.preventDefault()}
            aria-label="Contact enquiry form"
          >
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Rajesh Kumar"
                  className={styles.input}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="rajesh@example.com"
                  className={styles.input}
                  required
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="contact-phone">Mobile Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="+91 98XXX XXXXX"
                  className={styles.input}
                  pattern="[6-9]{1}[0-9]{9}"
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="contact-service">Area of Interest</label>
                <select id="contact-service" className={styles.select}>
                  <option value="">Select a service</option>
                  <option>Life Insurance</option>
                  <option>Health Insurance</option>
                  <option>Wealth Management</option>
                  <option>Retirement Planning</option>
                  <option>Tax Optimisation</option>
                  <option>Estate Planning</option>
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                className={styles.textarea}
                placeholder="Tell us about your financial goals or any specific questions…"
                rows={5}
              />
            </div>

            <button type="submit" className={`${styles.submitBtn} shimmer-btn`}>
              Send Enquiry
              <ArrowRight />
            </button>

            <p className={styles.disclaimer}>
              Your information is protected by end-to-end encryption. We do not sell your data.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ── Icons ─────────────────────────────────────────────────── */
function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
function MapPinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function ArrowRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden style={{ flexShrink: 0 }}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
