import BookBanner from "@/components/Book/BookBanner";
import BookForm from "@/components/Book/BookForm";
import BookSidebar from "@/components/Book/BookSidebar";
import BookingProcess from "@/components/Book/BookingProcess";
import Testimonials from "@/components/Book/Testimonials";
import styles from "./page.module.css";

export const metadata = {
  title: "Book Your Event - Mahek Events",
  description: "Book your event decorations with Mahek Events.",
};

export default function BookPage() {
  return (
    <main className={styles.main}>
      <BookBanner />
      
      <div className={`container ${styles.contentContainer}`}>
        <div className={styles.leftColumn}>
          <BookForm />
        </div>
        <div className={styles.rightColumn}>
          <BookSidebar />
        </div>
      </div>
      
      <BookingProcess />
      <Testimonials />
    </main>
  );
}
