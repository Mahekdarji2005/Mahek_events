import styles from './Testimonials.module.css';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      text: '"Beautiful decoration and excellent service. Everyone loved the birthday setup!"',
      author: "- Priya Shah",
      rating: 5
    },
    {
      text: '"The handmade paper decoration looked amazing. Highly recommended."',
      author: "- Rahul Patel",
      rating: 5
    },
    {
      text: '"Very professional team! They understand our requirements perfectly."',
      author: "- Neha Mehta",
      rating: 5
    }
  ];

  return (
    <div className={`container ${styles.testimonialsContainer}`}>
      <div className={styles.header}>
        <span className={styles.line}></span>
        <h2 className={styles.title}>What Our Clients Say</h2>
        <span className={styles.line}></span>
      </div>
      
      <div className={styles.grid}>
        {testimonials.map((t, i) => (
          <div key={i} className={styles.card}>
            <p className={styles.text}>{t.text}</p>
            <div className={styles.footer}>
              <div className={styles.stars}>
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={16} fill="#FFB800" color="#FFB800" />
                ))}
              </div>
              <span className={styles.author}>{t.author}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
