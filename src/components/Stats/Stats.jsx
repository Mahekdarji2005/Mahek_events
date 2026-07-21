import { CalendarDays, Trophy, Smile, Sparkles } from 'lucide-react';
import styles from './Stats.module.css';

export default function Stats() {
  const statsData = [
    { icon: <CalendarDays size={24} />, value: "100+", label: "Events Decorated", bgColor: "#e0f2fe", color: "#0ea5e9" },
    { icon: <Trophy size={24} />, value: "4", label: "Years Experience", bgColor: "#ffedd5", color: "#f97316" },
    { icon: <Smile size={24} />, value: "100%", label: "Customer Satisfaction", bgColor: "#ffe4e6", color: "#e11d48" },
    { icon: <Sparkles size={24} />, value: "25+", label: "Decoration Themes", bgColor: "#fef3c7", color: "#d97706" },
  ];

  return (
    <section className={styles.statsSection}>
      <div className={`container ${styles.statsContainer}`}>
        {statsData.map((stat, index) => (
          <div key={index} className={styles.statItem}>
            <div className={styles.iconWrapper} style={{ backgroundColor: stat.bgColor, color: stat.color }}>
              {stat.icon}
            </div>
            <div className={styles.statText}>
              <h3 className={styles.statValue}>{stat.value}</h3>
              <p className={styles.statLabel}>{stat.label}</p>
            </div>
            {index < statsData.length - 1 && <div className={styles.divider}></div>}
          </div>
        ))}
      </div>
    </section>
  );
}
