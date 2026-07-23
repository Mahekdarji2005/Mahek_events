import styles from './BookBanner.module.css';

export default function BookBanner() {
  return (
    <div className={styles.banner}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <span className={styles.subtitle}>Celebrate. Cherish. Create. Memories</span>
        <h1 className={styles.title}>Book Your Event</h1>
        <p className={styles.description}>
          Fill the details below and let us make your celebration unforgettable
        </p>
        <div className={styles.divider}>
          <span className={styles.line}></span>
          <span className={styles.heart}>❤️</span>
          <span className={styles.line}></span>
        </div>
      </div>
    </div>
  );
}
