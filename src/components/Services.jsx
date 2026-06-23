import { useRevealGroup } from '../hooks/useReveal';
import styles from './Services.module.css';

const SERVICES = [
  {
    icon: <ShieldIcon />,
    title: 'Life Insurance',
    desc:  'Tailored policies to ensure your family\'s standard of living is protected, no matter what the future holds.',
    tag:   'Protection',
  },
  {
    icon: <HeartIcon />,
    title: 'Health Insurance',
    desc:  'Comprehensive medical coverage solutions designed to safeguard your wealth against unexpected healthcare costs.',
    tag:   'Wellness',
  },
  {
    icon: <BalanceIcon />,
    title: 'Retirement Planning',
    desc:  'Strategic wealth accumulation to maintain your lifestyle and independence throughout your retirement years.',
    tag:   'Legacy',
  },
  {
    icon: <ChartIcon />,
    title: 'Wealth Management',
    desc:  'Bespoke investment strategies aligned with your risk tolerance and long-term financial objectives.',
    tag:   'Growth',
  },
  {
    icon: <MortarIcon />,
    title: 'Child Education',
    desc:  'Dedicated funds and investment plans to secure premier educational opportunities for the next generation.',
    tag:   'Future',
  },
  {
    icon: <TaxIcon />,
    title: 'Tax Optimisation',
    desc:  'Sophisticated structuring to legally optimise your tax liabilities and maximise your retained wealth.',
    tag:   'Efficiency',
  },
];

export function Services() {
  const groupRef = useRevealGroup();

  return (
    <section className={styles.section} id="services">
      <div className={`container ${styles.inner}`} ref={groupRef}>
        {/* Header */}
        <div className={`${styles.header} reveal`}>
          <p className={styles.preLabel}>
            <GoldLine /> What We Offer <GoldLine />
          </p>
          <h2 className={styles.title}>
            Comprehensive Financial Solutions
            <br />
            <em>for Every Life Goal</em>
          </h2>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} {...s} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, desc, tag, delay }) {
  const ref = useRevealGroup();

  return (
    <article
      ref={ref}
      className={`${styles.card} card-lift reveal`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={styles.cardTop}>
        <div className={styles.iconWrap}>{icon}</div>
        <span className={styles.tag}>{tag}</span>
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p  className={styles.cardDesc}>{desc}</p>
      <div className={styles.cardFooter}>
        <span className={styles.explore}>Explore</span>
        <ArrowDiag />
      </div>
      {/* Gold hover border line */}
      <div className={styles.borderGlow} aria-hidden />
    </article>
  );
}

/* ── Icon components ─────────────────────────────────── */
function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
function BalanceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
    </svg>
  );
}
function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" /><line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  );
}
function MortarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  );
}
function TaxIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6"/><path d="M9 9h.01M15 15h.01"/>
    </svg>
  );
}
function ArrowDiag() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M7 17L17 7M17 7H7M17 7v10"/>
    </svg>
  );
}
function GoldLine() {
  return <span style={{ display:'inline-block', width: 24, height: 1, background: 'var(--color-gold-accent)', verticalAlign: 'middle', margin: '0 8px' }} aria-hidden />;
}
