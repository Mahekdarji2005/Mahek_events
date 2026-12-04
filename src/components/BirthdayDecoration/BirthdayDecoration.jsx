import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import styles from './BirthdayDecoration.module.css';

const birthdayDecorations = [
  {
    id: 1,
    title: 'Fairy Light with Photos Birthday Decoration',
    price: '₹2,199',
    imageUrl: 'https://cdn.7eventzz.com/images/11/9114f56b-84ee-4eb6-8957-4044aa529639.webp',
  },
  {
    id: 2,
    title: 'Simple and Elegant Birthday Decoration at Home',
    price: '₹2,399',
    imageUrl: 'https://cdn.7eventzz.com/images/11/9fdde935-b03e-4f72-a1f5-4c34d9cccec1.webp',
  },
  {
    id: 3,
    title: 'Blue Silver Theme Birthday Decoration at Home',
    price: '₹2,399',
    imageUrl: 'https://cdn.7eventzz.com/images/11/688482a1-1539-40de-ae22-a51461bdb68f.webp',
  },
  {
    id: 4,
    title: 'Minimalist Birthday Decoration with Pastel Balloons',
    price: '₹2,299',
    imageUrl: 'https://cdn.7eventzz.com/11/minimalist-birthday-decoration-with-pastel-balloons-1785226558326-878167.webp',
  },
  {
    id: 5,
    title: 'Simple Hall Decoration for Birthday',
    price: '₹1,999',
    imageUrl: 'https://cdn.7eventzz.com/11/simple-hall-decoration-for-birthday-1785561801853-817008.webp',
  },
  {
    id: 6,
    title: 'Birthday Surprise Room Decoration',
    price: '₹2,199',
    imageUrl: 'https://cdn.7eventzz.com/11/birthday-surprise-room-decoration-1785561985308-288898.webp',
  },
  {
    id: 7,
    title: 'Car Boot Birthday Surprise Decoration',
    price: '₹1,599',
    imageUrl: 'https://cdn.7eventzz.com/images/11/9ae87ec8-48d8-45d3-b7a5-c0141875f739.webp',
  },
  {
    id: 8,
    title: 'Simple Happy Birthday Room Decoration',
    price: '₹1,749',
    imageUrl: 'https://cdn.7eventzz.com/11/simple-happy-birthday-room-decoration-1785562177951-711650.webp',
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

