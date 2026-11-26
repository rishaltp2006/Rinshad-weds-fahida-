import { useState } from "react";
import { GoldDefs } from "@/components/ornaments";
import { IntroOverlay } from "@/components/IntroOverlay";
import { Navbar } from "@/components/Navbar";
import { Petals } from "@/components/Petals";
import { BackgroundMusic } from "@/components/BackgroundMusic";
import { Hero } from "@/sections/Hero";
import { Invitation } from "@/sections/Invitation";
import { Couple } from "@/sections/Couple";
import { GroomFamily } from "@/sections/GroomFamily";
import { Countdown } from "@/sections/Countdown";
import { EventDetails } from "@/sections/EventDetails";
import { Location } from "@/sections/Location";
import { Gallery } from "@/sections/Gallery";
import { Blessings } from "@/sections/Blessings";
import { Contact } from "@/sections/Contact";
import { ThankYou } from "@/sections/ThankYou";
import { Footer } from "@/sections/Footer";

/**
 * RINSHAD TP & FAHIDA — Wedding Invitation
 * All wedding details are edited in  src/config/wedding.ts
 */
export default function App() {
  const [opened, setOpened] = useState(false);

  return (
    <>
      <GoldDefs />
      <IntroOverlay onOpen={() => setOpened(true)} />
      <Navbar visible={opened} />

      <main>
        <Hero ready={opened} />
        <Invitation />
        <Couple />
        <GroomFamily />
        <Countdown />
        <EventDetails />
        <Location />
        <Gallery />
        <Blessings />
        <Contact />
        <ThankYou />
      </main>

      <Footer />
      <Petals active={opened} />
      {/* One hidden YouTube player for the whole visit + a minimal OFF button */}
      <BackgroundMusic entered={opened} />
    </>
  );
}
