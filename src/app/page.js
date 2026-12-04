import Hero from "@/components/Hero/Hero";
import EventOrbit from "@/components/EventOrbit/EventOrbit";
import BirthdayDecoration from "@/components/BirthdayDecoration/BirthdayDecoration";

export default function Home() {
  return (
    <main>
        <Hero />
        <EventOrbit />
        <BirthdayDecoration />
        {/* Services Section will go here */}
      </main>
  );
}
