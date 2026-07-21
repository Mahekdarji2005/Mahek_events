import Hero from "@/components/Hero/Hero";
import Stats from "@/components/Stats/Stats";
import BirthdayDecoration from "@/components/BirthdayDecoration/BirthdayDecoration";

export default function Home() {
  return (
    <main>
        <Hero />
        <Stats />
        <BirthdayDecoration />
        {/* Services Section will go here */}
      </main>
  );
}
