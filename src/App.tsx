import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FundraisingProgress } from './components/FundraisingProgress';
import { EventsSection } from './components/EventsSection';
import { TheSoundSystem } from './components/TheSoundSystem';
import { BudgetSection } from './components/BudgetSection';
import { SoundHireAndFaq } from './components/SoundHireAndFaq';
import { SupportersWall } from './components/SupportersWall';
import { Footer } from './components/Footer';
import {
  INITIAL_FUNDRAISING_GOAL,
  CURRENT_TOTAL_RAISED,
  INITIAL_DONORS,
  UPCOMING_EVENTS,
} from './data';
import { Donor } from './types';

export default function App() {
  const [goal] = useState(INITIAL_FUNDRAISING_GOAL);
  const [totalRaised] = useState(CURRENT_TOTAL_RAISED);
  const [donors] = useState<Donor[]>(INITIAL_DONORS);

  return (
    <div className="min-h-screen bg-[#09080E] text-[#FAFAFA] flex flex-col selection:bg-[#8B5CF6] selection:text-white">
      <Navbar />

      <main className="flex-1">
        <Hero />

        <FundraisingProgress totalRaised={totalRaised} goal={goal} />

        <EventsSection events={UPCOMING_EVENTS} />

        <TheSoundSystem />

        <BudgetSection />

        <SoundHireAndFaq />

        <SupportersWall donors={donors} />
      </main>

      <Footer />
    </div>
  );
}
