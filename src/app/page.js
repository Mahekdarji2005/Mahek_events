import Hero from "@/components/Hero/Hero";
import EventOrbit from "@/components/EventOrbit/EventOrbit";
import BirthdayDecoration from "@/components/BirthdayDecoration/BirthdayDecoration";
import WaterBackground from "@/components/WaterBackground/WaterBackground";

export default function Home() {
  return (
    <main style={{ position: "relative" }}>
        <WaterBackground />
        <Hero />
        <EventOrbit />
        <BirthdayDecoration />
        {/* Services Section will go here */}
      </main>
  );
}
