import styles from './BookingProcess.module.css';

export default function BookingProcess() {
  const steps = [
    { num: "01", title: "Fill Booking Form" },
    { num: "02", title: "We Contact You" },
    { num: "03", title: "Discuss Theme & Budget" },
    { num: "04", title: "Receive Quotation" },
    { num: "05", title: "Confirm Booking" },
    { num: "06", title: "Enjoy Your Celebration 🎉" }
  ];

  return (
    <div className={`container ${styles.processContainer}`}>
      <div className={styles.header}>
        <span className={styles.line}></span>
        <h2 className={styles.title}>Our Simple Booking Process</h2>
        <span className={styles.line}></span>
      </div>
      <div className={styles.divider}>
        <span className={styles.heart}>❤️</span>
      </div>

      <div className={styles.timeline}>
        {steps.map((step, index) => (
          <div key={index} className={styles.step}>
            <div className={styles.stepCircle}>{step.num}</div>
            <div className={styles.stepTitle}>{step.title}</div>
            {index < steps.length - 1 && <div className={styles.connector}></div>}
          </div>
        ))}
      </div>
    </div>
  );
}
