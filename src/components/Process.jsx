import { useRevealGroup } from '../hooks/useReveal';
import styles from './Process.module.css';

const STEPS = [
  {
    num:   '01',
    title: 'Discovery',
    desc:  'An in-depth consultation to understand your complete financial picture, family structure, and long-term aspirations.',
    icon:  <DiscoverIcon />,
  },
  {
    num:   '02',
    title: 'Strategy',
    desc:  'Development of a bespoke architectural wealth plan that integrates insurance, investments, and estate considerations.',
    icon:  <StrategyIcon />,
  },
  {
    num:   '03',
    title: 'Implementation',
    desc:  'Precise, coordinated execution of the agreed-upon investment and insurance strategies with full transparency.',
    icon:  <ExecuteIcon />,
  },
  {
    num:   '04',
    title: 'Review & Evolve',
    desc:  'Ongoing quarterly monitoring and life-event adjustments to ensure your plan stays aligned with your goals.',
    icon:  <ReviewIcon />,
  },
];

export function Process() {
  const ref = useRevealGroup();

  return (
    <section className={styles.section} id="process">
      <div className={`container ${styles.inner}`} ref={ref}>
        {/* Header */}
        <div className={`${styles.header} reveal`}>
          <p className={styles.preLabel}>How We Work</p>
          <h2 className={styles.title}>A Simple Path to<br /><em>Financial Confidence</em></h2>
        </div>

        {/* Steps */}
        <div className={styles.steps}>
          {/* Connector line (desktop) */}
          <div className={styles.connector} aria-hidden>
            <div className={styles.connectorLine} />
          </div>

          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className={`${styles.step} reveal`}
              style={{ transitionDelay: `${i * 130}ms` }}
            >
              <div className={styles.stepHead}>
                <div className={styles.stepCircle}>
                  {step.icon}
                  <div className={styles.stepPulse} aria-hidden />
                </div>
                <div className={styles.stepNum}>{step.num}</div>
              </div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p  className={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Icons */
function DiscoverIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
      <path d="M11 8v6M8 11h6"/>
    </svg>
  );
}
function StrategyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/><path d="M3 17h7v4H3zM7 7v7h7"/>
    </svg>
  );
}
function ExecuteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  );
}
function ReviewIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
    </svg>
  );
}
