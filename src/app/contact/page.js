import ContactHeader from "@/components/Contact/ContactHeader";
import HelpTopics from "@/components/Contact/HelpTopics";
import ContactFormLayout from "@/components/Contact/ContactFormLayout";
import FAQ from "@/components/Contact/FAQ";

export const metadata = {
  title: "Contact Us | Mahek Events",
  description: "Get in touch with the Mahek Events team for bookings, custom themes, and support.",
};

export default function ContactPage() {
  return (
    <main style={{ backgroundColor: "#fafafa", minHeight: "100vh", paddingBottom: "4rem" }}>
      <ContactHeader />
      <HelpTopics />
      <ContactFormLayout />
      <FAQ />
    </main>
  );
}
