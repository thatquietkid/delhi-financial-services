import styles from './Footer.module.css';

const LEGAL_LINKS = [
  { label: 'Privacy Policy',         href: '#' },
  { label: 'Terms of Service',       href: '#' },
  { label: 'Regulatory Disclosures', href: '#' },
];

const RESOURCE_LINKS = [
  { label: 'Grievance Redressal', href: '#' },
  { label: 'Sitemap',             href: '#' },
  { label: 'Compliance',          href: '#' },
];

const SERVICES_LINKS = [
  { label: 'Life Insurance',        href: '#services' },
  { label: 'Health Insurance',      href: '#services' },
  { label: 'Wealth Management',     href: '#services' },
  { label: 'Retirement Planning',   href: '#services' },
  { label: 'Tax Optimisation',      href: '#services' },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Gold top bar */}
      <div className={styles.topBar} aria-hidden />

      <div className={`container ${styles.grid}`}>
        {/* Brand column */}
        <div className={styles.brand}>
          <div className={styles.logoMark}>DFS</div>
          <p className={styles.tagline}>
            Wealth. Legacy.<br />Confidence.
          </p>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Delhi Financial Services.<br />
            All rights reserved.
          </p>
          <p className={styles.reg}>
            Regulated by SEBI &amp; IRDAI
          </p>
          <div className={styles.social}>
            <a href="#" aria-label="LinkedIn" className={styles.socialLink}><LinkedInIcon /></a>
            <a href="#" aria-label="Twitter"  className={styles.socialLink}><TwitterIcon /></a>
            <a href="#" aria-label="Email"    className={styles.socialLink}><MailIcon /></a>
          </div>
        </div>

        {/* Services */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Services</h4>
          <ul className={styles.links}>
            {SERVICES_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className={`${styles.link} gold-link`}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Legal</h4>
          <ul className={styles.links}>
            {LEGAL_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className={`${styles.link} gold-link`}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Resources</h4>
          <ul className={styles.links}>
            {RESOURCE_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className={`${styles.link} gold-link`}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className="container">
          <p className={styles.bottomText}>
            Investment in securities market are subject to market risks. Read all scheme related documents carefully before investing.
            SEBI Registration No. INA000000000 · IRDAI License No. DB000000
          </p>
        </div>
      </div>
    </footer>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
    </svg>
  );
}
function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
    </svg>
  );
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  );
}
