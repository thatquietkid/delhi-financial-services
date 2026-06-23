import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Wealth',       href: '#services'  },
  { label: 'Life',         href: '#services'  },
  { label: 'Corporate',    href: '#process'   },
  { label: 'Institutional',href: '#why-us'    },
  { label: 'Private',      href: '#contact'   },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <a href="#" className={styles.brand} aria-label="Delhi Financial Services">
          <span className={styles.logoMark}>DFS</span>
          <span className={styles.brandName}>Delhi Financial Services</span>
        </a>

        {/* Desktop Nav */}
        <nav className={styles.links} aria-label="Primary">
          {NAV_LINKS.map(({ label, href }) => (
            <a key={label} href={href} className={`${styles.link} gold-link`}>
              {label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          <button className={styles.searchBtn} aria-label="Search">
            <SearchIcon />
          </button>
          <a href="#contact" className={`${styles.loginBtn} shimmer-btn`}>
            Client Login
          </a>
          {/* Mobile burger */}
          <button
            className={styles.burger}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className={`${styles.burgerLine} ${open ? styles.open1 : ''}`} />
            <span className={`${styles.burgerLine} ${open ? styles.open2 : ''}`} />
            <span className={`${styles.burgerLine} ${open ? styles.open3 : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`}>
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className={styles.drawerLink}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <a href="#contact" className={`${styles.drawerCta} shimmer-btn`} onClick={() => setOpen(false)}>
          Client Login
        </a>
      </div>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}
