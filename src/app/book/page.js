import BookBanner from "@/components/Book/BookBanner";
import BookContent from "@/components/Book/BookContent";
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
      <BookContent />
      <BookingProcess />
      <Testimonials />
    </main>
  );
}
