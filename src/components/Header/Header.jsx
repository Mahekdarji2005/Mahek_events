"use client";

import Link from 'next/link';
import Image from 'next/image';
import { CalendarDays, MapPin, ChevronDown, Search, Command, Headphones, Sparkles, ArrowRight, Star, Clock, ShieldCheck } from 'lucide-react';
import { useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

const subCategories = [
  { name: 'Balloon Decor', img: 'https://cdn.7eventzz.com/47/1768553827962.webp' },
  { name: 'Canopy Decor', img: 'https://cdn.7eventzz.com/47/1768479778615.webp' },
  { name: 'Car Boot Decor', img: 'https://cdn.7eventzz.com/47/1768479778694.webp' },
  { name: 'Kids Special', img: 'https://cdn.7eventzz.com/47/1768479939616.webp' },
  { name: 'Premium Decor', img: 'https://cdn.7eventzz.com/47/1768553827855.webp' },
  { name: 'Room Decor', img: 'https://cdn.7eventzz.com/47/1768479939905.webp' },
];

const balloonDropdownItems = [
  {
    id: 1,
    title: 'Fairy Light with Photos Birthday Decoration',
    tag: '27% OFF',
    price: '₹2,199',
    originalPrice: '₹2,999',
    rating: '5.0',
    reviews: '490',
    imageUrl: 'https://cdn.7eventzz.com/images/11/9114f56b-84ee-4eb6-8957-4044aa529639.webp',
    href: '#birthday-decoration'
  },
  {
    id: 2,
    title: 'Simple and Elegant Birthday Decoration at Home',
    tag: '20% OFF',
    price: '₹2,399',
    originalPrice: '₹2,999',
    rating: '4.9',
    reviews: '486',
    imageUrl: 'https://cdn.7eventzz.com/images/11/9fdde935-b03e-4f72-a1f5-4c34d9cccec1.webp',
    href: '#birthday-decoration'
  },
  {
    id: 3,
    title: 'Blue Silver Theme Birthday Decoration at Home',
    tag: '14% OFF',
    price: '₹2,399',
    originalPrice: '₹2,799',
    rating: '4.9',
    reviews: '483',
    imageUrl: 'https://cdn.7eventzz.com/images/11/688482a1-1539-40de-ae22-a51461bdb68f.webp',
    href: '#birthday-decoration'
  },
  {
    id: 4,
    title: 'Minimalist Birthday Decoration with Pastel Balloons',
    tag: '18% OFF',
    price: '₹2,299',
    originalPrice: '₹2,799',
    rating: '4.9',
    reviews: '482',
    imageUrl: 'https://cdn.7eventzz.com/11/minimalist-birthday-decoration-with-pastel-balloons-1785226558326-878167.webp',
    href: '#birthday-decoration'
  },
  {
    id: 5,
    title: 'Simple Hall Decoration for Birthday',
    tag: '20% OFF',
    price: '₹1,999',
    originalPrice: '₹2,499',
    rating: '4.9',
    reviews: '481',
    imageUrl: 'https://cdn.7eventzz.com/11/simple-hall-decoration-for-birthday-1785561801853-817008.webp',
    href: '#birthday-decoration'
  },
  {
    id: 6,
    title: 'Birthday Surprise Room Decoration',
    tag: '15% OFF',
    price: '₹2,199',
    originalPrice: '₹2,599',
    rating: '4.9',
    reviews: '481',
    imageUrl: 'https://cdn.7eventzz.com/11/birthday-surprise-room-decoration-1785561985308-288898.webp',
    href: '#birthday-decoration'
  },
  {
    id: 7,
    title: 'Car Boot Birthday Surprise Decoration',
    tag: '11% OFF',
    price: '₹1,599',
    originalPrice: '₹1,799',
    rating: '4.9',
    reviews: '480',
    imageUrl: 'https://cdn.7eventzz.com/images/11/9ae87ec8-48d8-45d3-b7a5-c0141875f739.webp',
    href: '#birthday-decoration'
  },
  {
    id: 8,
    title: 'Simple Happy Birthday Room Decoration',
    tag: '🔥 Trending',
    price: '₹1,749',
    originalPrice: '₹1,999',
    rating: '5.0',
    reviews: '480',
    imageUrl: 'https://cdn.7eventzz.com/11/simple-happy-birthday-room-decoration-1785562177951-711650.webp',
    href: '#birthday-decoration'
  }
];

export default function Header() {
  const pathname = usePathname();
  const isLandingPage = pathname === '/';
  const [activeDropdown, setActiveDropdown] = useState(null);
  const timeoutRef = useRef(null);

  const categories = [
    "Balloon Decoration", "Anniversary Decoration", "Baby Shower", 
    "Baby Welcome", "Kids Special", "Other Decorations", 
    "Wedding", "Candle Light Dinner"
  ];

  const handleMouseEnter = (cat) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (cat === "Balloon Decoration") {
      setActiveDropdown("Balloon Decoration");
    } else {
      setActiveDropdown(null);
    }
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  if (isLandingPage) {
    return null;
  }

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.headerContainer}`}>
          <div className={styles.leftSection}>
            <div className={styles.logo}>
              <Link href="/">
                <div className={styles.logoText}>
                  <span className={styles.brandName}>Mahek</span>
                  <span className={styles.brandSub}>EVENTS</span>
                </div>
                <div className={styles.tagline}>We Decorate. You Celebrate.</div>
              </Link>
            </div>

            <div className={styles.locationSelector}>
              <MapPin size={18} className={styles.locationIcon} />
              <div className={styles.locationText}>
                <span className={styles.deliverTo}>DELIVER TO</span>
                <span className={styles.city}>Vadodara <ChevronDown size={14} style={{display: 'inline-block', verticalAlign: 'middle', marginLeft: '2px'}} /></span>
              </div>
            </div>
          </div>

          <div className={styles.searchBar}>
            <Search size={18} className={styles.searchIcon} />
            <input type="text" placeholder="Search decorations..." className={styles.searchInput} />
            <div className={styles.searchShortcut}>
              <Command size={14} /> <span>K</span>
            </div>
          </div>

          <div className={styles.actions}>
            <Link href="/contact" passHref>
              <button className={styles.iconBtn} aria-label="Support">
                <Headphones size={24} />
              </button>
            </Link>
            <Link href="/book" passHref>
              <button className={styles.signInBtn}>
                <div className={styles.userIconBg}>
                  <CalendarDays size={18} />
                </div>
                Book your event
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Secondary Category Nav */}
      <div 
        className={styles.categoryNav}
        onMouseLeave={handleMouseLeave}
      >
        <div className={`container ${styles.categoryContainer}`}>
          <ul className={styles.categoryList}>
            {categories.map((cat, i) => (
              <li 
                key={i} 
                className={`${styles.categoryItem} ${activeDropdown === cat ? styles.categoryItemActive : ''}`}
                onMouseEnter={() => handleMouseEnter(cat)}
              >
                {cat === "Balloon Decoration" ? (
                  <Link href="/balloon-decoration" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                    {cat}
                  </Link>
                ) : (
                  <span>{cat}</span>
                )}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '4px', opacity: 0.5}}>
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </li>
            ))}
          </ul>
        </div>

        {/* Balloon Decoration Dropdown Menu */}
        {activeDropdown === "Balloon Decoration" && (
          <div 
            className={styles.dropdownMenu}
            onMouseEnter={() => {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
            }}
            onMouseLeave={handleMouseLeave}
          >
            <div className={styles.dropdownHeader}>
              <div>
                <div className={styles.dropdownTitleGroup}>
                  <Sparkles size={18} color="#7c3aed" />
                  <h3 className={styles.dropdownTitle}>Birthday Balloon Decorations</h3>
                  <span className={styles.priceStartBadge}>Starts ₹1,499</span>
                </div>
                <p className={styles.dropdownSubtitle}>Same-Day Birthday Balloon Setup by Professional Decorators</p>
              </div>
              <Link href="/balloon-decoration" className={styles.dropdownViewAll} onClick={() => setActiveDropdown(null)}>
                View Full Balloon Decor Page <ArrowRight size={16} />
              </Link>
            </div>

            {/* Quick Subcategory Pills */}
            <div className={styles.subCategoryPills}>
              {subCategories.map((sub, idx) => (
                <div key={idx} className={styles.subCategoryPill}>
                  <div className={styles.pillImgWrapper}>
                    <Image src={sub.img} alt={sub.name} fill className={styles.pillImg} sizes="30px" />
                  </div>
                  <span>{sub.name}</span>
                </div>
              ))}
            </div>

            {/* Products Grid */}
            <div className={styles.dropdownGrid}>
              {balloonDropdownItems.map((item) => (
                <Link 
                  key={item.id} 
                  href={item.href} 
                  className={styles.dropdownCard}
                  onClick={() => setActiveDropdown(null)}
                >
                  <div className={styles.cardImageWrapper}>
                    <Image 
                      src={item.imageUrl} 
                      alt={item.title} 
                      fill 
                      sizes="(max-width: 768px) 50vw, 180px"
                      className={styles.cardImage} 
                    />
                    <span className={styles.cardBadge}>{item.tag}</span>
                  </div>
                  <div className={styles.cardContent}>
                    <h4 className={styles.cardTitle}>{item.title}</h4>
                    
                    <div className={styles.ratingRow}>
                      <Star size={11} fill="#16a34a" color="#16a34a" />
                      <span className={styles.ratingText}>{item.rating}</span>
                      <span className={styles.reviewsText}>({item.reviews})</span>
                    </div>

                    <div className={styles.cardFooter}>
                      <div className={styles.priceContainer}>
                        <span className={styles.cardPrice}>{item.price}</span>
                        <span className={styles.originalPrice}>{item.originalPrice}</span>
                      </div>
                      <span className={styles.cardAction}>Book &rarr;</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className={styles.dropdownFooterBanner}>
              <div className={styles.bannerText}>
                <Clock size={16} color="#7c3aed" />
                <span><strong>⚡ Setup in 2 Hours:</strong> 50,000+ Verified Balloon Decorations Completed Across India!</span>
              </div>
              <Link href="/book" onClick={() => setActiveDropdown(null)}>
                <button className={styles.bannerBtn}>Book Same-Day Setup</button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}


