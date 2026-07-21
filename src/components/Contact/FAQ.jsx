"use client";
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './FAQ.module.css';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // Make the 1st item open by default

  const faqs = [
    { question: "How do I book a decoration?", answer: "You can book easily via WhatsApp, Phone call or through our website form." },
    { question: "Which areas do you serve?", answer: "We currently serve Vadodara, Ahmedabad, Surat and surrounding regions." },
    { question: "Can I customise a decoration?", answer: "Absolutely! Let us know your preferred theme and colors, and we'll handle the rest." },
  ];

  return (
    <section className={`container ${styles.faqSection}`}>
      <div className={styles.header}>
        <h2 className={styles.title}>Frequently Asked Questions</h2>
        <p className={styles.subtitle}>Quick answers to the things people ask us most.</p>
        <div className={styles.divider}></div>
      </div>

      <div className={styles.faqList}>
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`${styles.faqItem} ${openIndex === index ? styles.open : ''}`}
            onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
          >
            <div className={styles.questionContainer}>
              <h4 className={styles.question}>{faq.question}</h4>
              <ChevronDown 
                size={20} 
                className={`${styles.chevron} ${openIndex === index ? styles.chevronOpen : ''}`} 
              />
            </div>
            {openIndex === index && (
              <div className={styles.answer}>
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
