import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Eye,
  Heart,
  Palette,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import styles from './AboutPage.module.css';

const SERVICE_CATEGORIES = [
  {
    title: 'Birthday Celebrations',
    desc: 'Custom balloon arches, neon backdrops, and themed setups for all ages.',
    image: '/images/02.jpg',
  },
  {
    title: 'Dreamy Baby Shower',
    desc: 'Pastel balloon garlands, adorable props, and warm welcoming backdrops.',
    image: '/images/09.jpg',
  },
  {
    title: 'Welcome Baby Ceremony',
    desc: 'Fresh marigold & rose petal rangoli pathways with festive balloons.',
    image: '/images/10.jpg',
  },
  {
    title: 'Weddings & Engagement',
    desc: 'Grand floral mandaps, chandeliers, and romantic ceremony aisles.',
    image: '/images/service2.png',
  },
  {
    title: 'Bride-To-Be Parties',
    desc: 'Rose-gold shimmer walls, foil accents, and celebratory props.',
    image: '/images/bride to be/02.jpg',
  },
  {
    title: 'Anniversary & Milestones',
    desc: 'Elegant candlelight, floral styling, and personalized celebration decor.',
    image: '/images/15.jpg',
  },
];

const WHY_CHOOSE_US = [
  {
    icon: Palette,
    title: 'Creative & Custom Themes',
    desc: 'Tailored colour palettes, backdrops, and props designed around your vision.',
  },
  {
    icon: Sparkles,
    title: 'Attention to Every Detail',
    desc: 'Every balloon, flower, and light is placed with precision and care.',
  },
  {
    icon: ShieldCheck,
    title: 'Stress-Free Execution',
    desc: 'On-time setup and seamless coordination so you can simply enjoy your day.',
  },
  {
    icon: Heart,
    title: 'Memories That Last',
    desc: 'We craft warm, joyful atmospheres that turn moments into lifelong memories.',
  },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* 1. Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.heroBadge}>
            <Sparkles size={14} />
            ABOUT MAHEK EVENTS
          </span>
          <h1 className={styles.heroTitle}>
            About Mahek Events –{' '}
            <span className={styles.heroHighlight}>Making Every Celebration Special</span>
          </h1>
          <p className={styles.heroSub}>
            We Turn Your Special Moments Into Beautiful Memories!
          </p>
        </div>
      </section>

      {/* 2. Our Story */}
      <section className={styles.storySection}>
        <div className={`container ${styles.storyInner}`}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>OUR STORY</span>
            <h2 className={styles.sectionTitle}>
              We Turn Your Special Moments Into Beautiful Memories!
            </h2>
          </div>

          <div className={styles.storyCard}>
            <p>
              At <strong>Mahek Events</strong>, we believe every celebration deserves to be extraordinary. We are passionate about transforming ordinary spaces into beautiful, memorable experiences through creative decorations, elegant designs, and personalized event setups.
            </p>
            <p>
              Whether it&apos;s a birthday celebration, dreamy baby shower, welcome baby ceremony, wedding, anniversary, engagement, bride-to-be party, or any special occasion, we bring your ideas to life with creativity, dedication, and attention to every little detail.
            </p>
            <p>
              From choosing the perfect theme and colour combinations to creating stunning backdrops, balloon arrangements, floral decorations, and customized setups, we take care of every detail to make your celebration truly special.
            </p>
            <div className={styles.goalQuote}>
              Our goal is simple: <strong>You Celebrate, We Decorate!</strong>
            </div>
            <p>
              We are committed to making every event beautiful, stress-free, and unforgettable. Because for us, it&apos;s not just about decorating a venue; it&apos;s about creating happiness, capturing emotions, and making memories that last forever.
            </p>
            <p className={styles.storySignoff}>
              Mahek Events – Making Every Celebration More Beautiful!
            </p>
          </div>
        </div>
      </section>

      {/* 3. Our Services */}
      <section className={styles.servicesSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>OUR SERVICES</span>
            <h2 className={styles.sectionTitle}>Decoration Categories</h2>
            <p className={styles.sectionSub}>
              Explore our curated setups designed for every milestone and celebration.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {SERVICE_CATEGORIES.map((service) => (
              <div key={service.title} className={styles.serviceCard}>
                <div className={styles.serviceImgWrap}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={styles.serviceImg}
                  />
                </div>
                <div className={styles.serviceBody}>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className={styles.whySection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>WHY CHOOSE US</span>
            <h2 className={styles.sectionTitle}>Crafted With Care &amp; Creativity</h2>
          </div>

          <div className={styles.whyGrid}>
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className={styles.whyCard}>
                  <div className={styles.whyIcon}>
                    <Icon size={24} />
                  </div>
                  <h3 className={styles.whyTitle}>{item.title}</h3>
                  <p className={styles.whyDesc}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Our Mission & Vision */}
      <section className={styles.missionSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>OUR MISSION &amp; VISION</span>
            <h2 className={styles.sectionTitle}>Our Brand Purpose</h2>
          </div>

          <div className={styles.missionGrid}>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>
                <Target size={24} />
              </div>
              <h3>Our Mission</h3>
              <p>
                To deliver stress-free, personalized, and breathtaking event decorations that bring joy to every host and guest — handling every detail so you can celebrate freely.
              </p>
              <ul className={styles.missionList}>
                <li><CheckCircle2 size={16} /> Personalized themes &amp; colour styling</li>
                <li><CheckCircle2 size={16} /> Reliable, on-time venue transformation</li>
              </ul>
            </div>

            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>
                <Eye size={24} />
              </div>
              <h3>Our Vision</h3>
              <p>
                To be the most trusted celebration partner for families and couples — known for turning everyday spaces into unforgettable memories that last a lifetime.
              </p>
              <ul className={styles.missionList}>
                <li><CheckCircle2 size={16} /> Inspiring designs for every occasion</li>
                <li><CheckCircle2 size={16} /> Creating happiness in every detail</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call to Action */}
      <section className={styles.ctaSection}>
        <div className={`container ${styles.ctaCard}`}>
          <h2 className={styles.ctaTitle}>Let&apos;s Plan Your Celebration!</h2>
          <p className={styles.ctaDesc}>
            Share your ideas with us and let Mahek Events turn your special occasion into an unforgettable experience.
          </p>
          <div className={styles.ctaActions}>
            <Link href="/book" className={styles.ctaPrimary}>
              <CalendarDays size={18} />
              Book Your Event
              <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className={styles.ctaSecondary}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
