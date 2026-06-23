import styles from './Marquee.module.css';

const ITEMS = [
  'SEBI Registered',
  'IRDAI Approved',
  'ISO 27001 Certified',
  '₹2,400 Cr+ AUM',
  '18,000+ Families',
  '25 Years of Trust',
  'Award Winning Service',
  'Zero Hidden Charges',
];

export function Marquee() {
  return (
    <div className={styles.marqueeWrap} aria-hidden>
      <div className={styles.track}>
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i} className={styles.item}>
            <span className={styles.dot} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
