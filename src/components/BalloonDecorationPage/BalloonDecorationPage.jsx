"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck, Clock, CheckCircle2,
  ChevronRight, ArrowRight, HelpCircle,
  ChevronDown, Filter, Award
} from 'lucide-react';
import styles from './BalloonDecorationPage.module.css';

const subCategories = [
  { id: 'all', name: 'All Setups (24+)', img: 'https://cdn.7eventzz.com/47/1768553827962.webp' },
  { id: 'balloon', name: 'Balloon Decor', img: 'https://cdn.7eventzz.com/47/1768553827962.webp' },
  { id: 'canopy', name: 'Canopy Decor', img: 'https://cdn.7eventzz.com/47/1768479778615.webp' },
  { id: 'carboot', name: 'Car Boot Decor', img: 'https://cdn.7eventzz.com/47/1768479778694.webp' },
  { id: 'kids', name: 'Kids Special', img: 'https://cdn.7eventzz.com/47/1768479939616.webp' },
  { id: 'premium', name: 'Premium Decor', img: 'https://cdn.7eventzz.com/47/1768553827855.webp' },
  { id: 'room', name: 'Room Decor', img: 'https://cdn.7eventzz.com/47/1768479939905.webp' },
];

const allProducts = [
  {
    id: 1,
    category: 'balloon',
    title: 'Fairy Light with Photos Birthday Balloon Decoration',
    price: 2199,
    city: 'Vadodara & Pan-India',
    imageUrl: 'https://cdn.7eventzz.com/images/11/9114f56b-84ee-4eb6-8957-4044aa529639.webp',
    tag: 'Best Seller',
    isPopular: true
  },
  {
    id: 2,
    category: 'balloon',
    title: 'Simple and Elegant Birthday Balloon Decoration at Home',
    price: 2399,
    city: 'Hyderabad',
    imageUrl: 'https://cdn.7eventzz.com/images/11/9fdde935-b03e-4f72-a1f5-4c34d9cccec1.webp',
    tag: 'Trending',
    isPopular: true
  },
  {
    id: 3,
    category: 'balloon',
    title: 'Blue Silver Royal Theme Birthday Decoration at Home',
    price: 2399,
    city: 'Vadodara',
    imageUrl: 'https://cdn.7eventzz.com/images/11/688482a1-1539-40de-ae22-a51461bdb68f.webp',
    tag: 'Royal Theme',
    isPopular: true
  },
  {
    id: 4,
    category: 'balloon',
    title: 'Minimalist Birthday Decoration with Pastel Balloons',
    price: 2299,
    city: 'Mumbai',
    imageUrl: 'https://cdn.7eventzz.com/11/minimalist-birthday-decoration-with-pastel-balloons-1785226558326-878167.webp',
    tag: 'Pastel Arch',
    isPopular: false
  },
  {
    id: 5,
    category: 'room',
    title: 'Simple Hall & Living Room Balloon Decoration',
    price: 1999,
    city: 'Delhi NCR',
    imageUrl: 'https://cdn.7eventzz.com/11/simple-hall-decoration-for-birthday-1785561801853-817008.webp',
    tag: 'Express Setup',
    isPopular: false
  },
  {
    id: 6,
    category: 'room',
    title: 'Birthday Surprise Bedroom Balloon Decoration',
    price: 2199,
    city: 'Bangalore',
    imageUrl: 'https://cdn.7eventzz.com/11/birthday-surprise-room-decoration-1785561985308-288898.webp',
    tag: 'Midnight Special',
    isPopular: true
  },
  {
    id: 7,
    category: 'carboot',
    title: 'Car Boot Birthday Surprise Balloon Setup',
    price: 1599,
    city: 'Pune',
    imageUrl: 'https://cdn.7eventzz.com/images/11/9ae87ec8-48d8-45d3-b7a5-c0141875f739.webp',
    tag: 'Car Surprise',
    isPopular: false
  },
  {
    id: 8,
    category: 'room',
    title: 'Simple Happy Birthday Foil & Latex Balloon Setup',
    price: 1749,
    city: 'Ahmedabad',
    imageUrl: 'https://cdn.7eventzz.com/11/simple-happy-birthday-room-decoration-1785562177951-711650.webp',
    tag: '🔥 Popular',
    isPopular: true
  },
  {
    id: 9,
    category: 'balloon',
    title: 'Budget Hall Balloon Decoration Package',
    price: 1499,
    city: 'Vadodara',
    imageUrl: 'https://cdn.7eventzz.com/11/simple-hall-decoration-1785216516633-781870.webp',
    tag: 'Budget Pick',
    isPopular: false
  },
  {
    id: 10,
    category: 'premium',
    title: 'Black & White Metallic Balloon Garland Theme',
    price: 1999,
    city: 'Kolkata',
    imageUrl: 'https://cdn.7eventzz.com/11/simple-black-and-white-birthday-decoration-1785225148818-744846.webp',
    tag: 'Monochrome',
    isPopular: false
  },
  {
    id: 11,
    category: 'canopy',
    title: 'Romantic Net Canopy with Fairy Light & Balloons',
    price: 2699,
    city: 'Vadodara',
    imageUrl: 'https://cdn.7eventzz.com/47/1768479778615.webp',
    tag: 'Canopy Special',
    isPopular: true
  },
  {
    id: 12,
    category: 'kids',
    title: 'Kids Jungle Theme Balloon Birthday Arch',
    price: 2999,
    city: 'Pan-India',
    imageUrl: 'https://cdn.7eventzz.com/47/1768479939616.webp',
    tag: 'Kids Favorite',
    isPopular: true
  }
];

const faqs = [
  {
    q: "How much does balloon decoration at home cost in India?",
    a: "Packages on Mahek Events start from ₹1,499 for simple room and wall setups. Most home birthday balloon decorations fall between ₹1,499 and ₹4,999. Premium backdrop ring setups with neon lights range up to ₹12,000. All prices are 100% fixed with no hidden fees."
  },
  {
    q: "Can I book same-day balloon decoration in Vadodara?",
    a: "Yes! We offer same-day express setup across Vadodara and 90+ cities. Connect with us on WhatsApp or book online to lock your preferred time slot within 2 to 3 hours."
  },
  {
    q: "Do you offer midnight birthday surprise balloon decoration?",
    a: "Yes. Midnight surprises are among our most booked services. Our professional decorators arrive before midnight, set up quietly, and complete the surprise room transition seamlessly."
  },
  {
    q: "How long does a balloon setup take?",
    a: "Standard home and wall setups take 45 to 90 minutes. Large themed balloon arches, canopy setups, and metallic ring backdrop installations take around 90 to 120 minutes."
  },
  {
    q: "Is professional balloon decoration better than DIY?",
    a: "Yes! DIY setups usually consume 3+ hours of tedious work and inflating, while professional balloon artists ensure perfect color harmony, proportioned arches, non-damaging tape, and picture-perfect backdrop framing."
  }
];

export default function BalloonDecorationPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [openFaq, setOpenFaq] = useState(null);

  // Filter products
  const filteredProducts = allProducts.filter(p => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return Number(b.isPopular) - Number(a.isPopular);
  });

  return (
    <div className={styles.pageWrapper}>
      {/* Breadcrumb */}
      <div className={`container ${styles.breadcrumbContainer}`}>
        <nav className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <ChevronRight size={14} />
          <span className={styles.activeBreadcrumb}>Balloon Decoration</span>
        </nav>
      </div>

      {/* Hero Banner Section */}
      <section className={styles.heroSection}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>
              <Clock size={14} color="#7c3aed" />
              <span>⚡ Setup in 2 Hours • 50,000+ Completed Setups</span>
            </div>
            <h1 className={styles.heroTitle}>
              Balloon Decoration at Home
            </h1>
            <p className={styles.heroSub}>
              Book professional balloon decorators in Vadodara & across India starting at <strong>₹1,499</strong>. Verified decorators, 100% fixed transparent pricing, and same-day delivery.
            </p>

            <div className={styles.trustBadges}>
              <div className={styles.trustBadge}>
                <ShieldCheck size={16} color="#7c3aed" />
                <span><strong>Verified Decorators</strong></span>
              </div>
              <div className={styles.trustBadge}>
                <CheckCircle2 size={16} color="#16a34a" />
                <span><strong>Fixed Price Guarantee</strong></span>
              </div>
            </div>

            <div className={styles.heroActions}>
              <Link href="/book">
                <button className={styles.primaryBtn}>
                  Book Express Balloon Setup <ArrowRight size={18} />
                </button>
              </Link>
              <a href="https://wa.me/919316049623" target="_blank" rel="noopener noreferrer">
                <button className={styles.whatsappBtn}>
                  WhatsApp Quick Booking
                </button>
              </a>
            </div>
          </div>

          <div className={styles.heroImageWrapper}>
            <Image
              src="https://cdn.7eventzz.com/images/11/9114f56b-84ee-4eb6-8957-4044aa529639.webp"
              alt="Balloon Decoration at Home"
              fill
              priority
              className={styles.heroImg}
              sizes="(max-width: 992px) 100vw, 50vw"
            />
            <div className={styles.floatingPriceTag}>
              <span>Packages From</span>
              <strong>₹1,499</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Category Carousel & Filters */}
      <section className={styles.categorySection}>
        <div className={`container ${styles.categoryContainer}`}>
          <div className={styles.sectionHeadingRow}>
            <div>
              <h2 className={styles.sectionTitle}>Explore Balloon Decor Categories</h2>
              <p className={styles.sectionSub}>Choose from room, hall, car boot, canopy, and kids themes</p>
            </div>
          </div>

          <div className={styles.categoryGrid}>
            {subCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`${styles.catCard} ${selectedCategory === cat.id ? styles.activeCatCard : ''}`}
              >
                <div className={styles.catImgWrapper}>
                  <Image src={cat.img} alt={cat.name} fill className={styles.catImg} sizes="80px" />
                </div>
                <span className={styles.catName}>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Catalog Grid & Controls */}
      <section className={styles.catalogSection}>
        <div className={`container ${styles.catalogContainer}`}>
          <div className={styles.controlsBar}>
            <div className={styles.countText}>
              Showing <strong>{sortedProducts.length}</strong> balloon decoration setups
            </div>

            <div className={styles.sortControls}>
              <span className={styles.sortLabel}>
                <Filter size={14} /> Sort By:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.sortSelect}
              >
                <option value="popular">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className={styles.productGrid}>
            {sortedProducts.map((item) => (
              <div key={item.id} className={styles.productCard}>
                <div className={styles.productImgWrapper}>
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className={styles.productImg}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {item.tag && <span className={styles.featureTag}>{item.tag}</span>}
                </div>

                <div className={styles.productBody}>
                  <div className={styles.ratingRow}>
                    <span className={styles.cityText}>{item.city}</span>
                  </div>

                  <h3 className={styles.productTitle}>{item.title}</h3>

                  <div className={styles.productFooter}>
                    <div className={styles.priceCol}>
                      <div className={styles.currentPrice}>₹{item.price.toLocaleString()}</div>
                    </div>

                    <Link href="/book">
                      <button className={styles.cardBookBtn}>
                        Book Now
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Feature Cards */}
      <section className={styles.whySection}>
        <div className={`container ${styles.whyContainer}`}>
          <div className={styles.sectionHeaderCenter}>
            <Award size={28} color="#7c3aed" />
            <h2 className={styles.sectionTitle}>Why Choose Mahek Events Balloon Decorators?</h2>
            <p className={styles.sectionSub}>Trusted by over 50,000+ families for hassle-free birthday & event decorations</p>
          </div>

          <div className={styles.whyGrid}>
            <div className={styles.whyCard}>
              <div className={styles.whyIconBg}>⚡</div>
              <h3>2-Hour Express Setup</h3>
              <p>Book last-minute and get your balloons setup in as little as 2 hours by expert decorators.</p>
            </div>

            <div className={styles.whyCard}>
              <div className={styles.whyIconBg}>💰</div>
              <h3>100% Fixed Prices</h3>
              <p>Transparent pricing starting at ₹1,499 with no hidden delivery or service charges.</p>
            </div>

            <div className={styles.whyCard}>
              <div className={styles.whyIconBg}>🎨</div>
              <h3>Instagram Theme Copies</h3>
              <p>Have an Instagram screenshot? Share it with us and we will recreate it for your home space.</p>
            </div>

            <div className={styles.whyCard}>
              <div className={styles.whyIconBg}>🎈</div>
              <h3>Premium & Safe Balloons</h3>
              <p>We use non-toxic, metallic, and long-lasting pastel balloons with non-damaging wall tapes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className={styles.faqSection}>
        <div className={`container ${styles.faqContainer}`}>
          <div className={styles.sectionHeaderCenter}>
            <HelpCircle size={28} color="#7c3aed" />
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            <p className={styles.sectionSub}>Everything you need to know about home balloon decoration</p>
          </div>

          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`${styles.faqItem} ${openFaq === index ? styles.faqOpen : ''}`}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <div className={styles.faqQuestion}>
                  <span>{faq.q}</span>
                  <ChevronDown size={18} className={styles.faqArrow} />
                </div>
                {openFaq === index && (
                  <div className={styles.faqAnswer}>
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
