import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import styles from './BirthdayDecoration.module.css';

const birthdayDecorations = [
  {
    id: 1,
    title: 'Gold & Cream Neon Birthday Decoration',
    price: '₹2,499',
    imageUrl: '/images/02.jpg',
  },
  {
    id: 2,
    title: 'Black & Gold Candlelight Birthday Setup',
    price: '₹1,999',
    imageUrl: '/images/03.jpg',
  },
  {
    id: 3,
    title: 'Royal Blue & Gold Birthday Backdrop',
    price: '₹2,399',
    imageUrl: '/images/04.jpg',
  },
  {
    id: 4,
    title: 'Pastel Pink & Teddy Baby Shower Decor',
    price: '₹3,499',
    imageUrl: '/images/09.jpg',
  },
  {
    id: 5,
    title: 'Marigold & Rose Petal Welcome Baby Setup',
    price: '₹2,999',
    imageUrl: '/images/10.jpg',
  },
  {
    id: 6,
    title: 'Lavender & Peach Welcome Baby Bedroom',
    price: '₹2,699',
    imageUrl: '/images/13.jpg',
  },
  {
    id: 7,
    title: 'Kids 1st Birthday Pastel Balloon Arch',
    price: '₹3,299',
    imageUrl: '/images/15.jpg',
  },
  {
    id: 8,
    title: 'Grand Outdoor Floral Wedding Mandap',
    price: '₹19,999',
    imageUrl: '/images/service2.png',
  },
  {
    id: 9,
    title: 'Rose Gold & Pink Neon 5th Birthday Arch',
    price: '₹2,899',
    imageUrl: '/images/19.jpg',
  },
  {
    id: 10,
    title: 'We Can Bearly Wait Blue & Gold Baby Shower',
    price: '₹3,199',
    imageUrl: '/images/20.jpg',
  },
  {
    id: 11,
    title: 'Traditional Sage & Gold Mundan Ceremony Arch',
    price: '₹3,499',
    imageUrl: '/images/22.jpg',
  },
  {
    id: 12,
    title: 'Seemant Sanskar Lavender & Pink Backdrop',
    price: '₹3,999',
    imageUrl: '/images/24.jpg',
  }
];

export default function BirthdayDecoration() {
  return (
    <section className={styles.section} id="birthday-decoration">
      <div className={`container ${styles.container}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>Birthday Decoration at Home</h2>
          <p className={styles.subtitle}>Book professional balloon decorations starting from ₹1,499 with same-day setup</p>
        </div>

        <div className={styles.grid}>
          {birthdayDecorations.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  style={{ objectFit: 'cover' }}
                  className={styles.image}
                />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{item.title}</h3>

                <div className={styles.cardFooter}>
                  <div className={styles.priceGroup}>
                    <span className={styles.currentPrice}>{item.price}</span>
                  </div>
                  <Link href="/book">
                    <button className={styles.bookBtn}>Book Now</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

