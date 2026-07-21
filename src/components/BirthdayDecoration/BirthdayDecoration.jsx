import Image from 'next/image';
import styles from './BirthdayDecoration.module.css';

const birthdayDecorations = [
  {
    id: 1,
    title: 'Kids 2nd Birthday Balloon Decoration',
    imageUrl: 'https://images.unsplash.com/photo-1530103862676-de88b485fe6c?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Fairy Light with Photos Birthday Decoration',
    imageUrl: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Simple and Elegant Birthday Decoration at Home',
    imageUrl: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Blue Silver Theme Birthday Decoration at Home',
    imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Minimalist Birthday Decoration with Pastel Balloons',
    imageUrl: 'https://images.unsplash.com/photo-1602631985686-1bb0e9551150?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 6,
    title: 'Simple Hall Decoration for Birthday',
    imageUrl: 'https://images.unsplash.com/photo-1533294455009-a77b7557d2d1?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 7,
    title: 'Birthday Surprise Room Decoration',
    imageUrl: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 8,
    title: 'Car boot Decoration',
    imageUrl: 'https://images.unsplash.com/photo-1582294158498-fdfd3ec62b08?q=80&w=600&auto=format&fit=crop',
  }
];

export default function BirthdayDecoration() {
  return (
    <section className={styles.section} id="birthday-decoration">
      <div className={`container ${styles.container}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>Birthday Decoration</h2>
          <p className={styles.subtitle}>Explore our beautiful birthday setups</p>
        </div>

        <div className={styles.grid}>
          {birthdayDecorations.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image 
                  src={item.imageUrl} 
                  alt={item.title} 
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  style={{ objectFit: 'cover' }}
                  className={styles.image}
                />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
