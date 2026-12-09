import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DoorsSection } from './components/DoorsSection';
import { ProjectRoom } from './components/ProjectRoom';
import { SolarJourney } from './components/SolarJourney';
import { ContactModal, SkillsAndContact } from './components/SkillsAndContact';
import { VenomMagneticLayer } from './components/VenomMagneticLayer';
import { portfolioData } from './data/portfolio';

export function App() {
  const [activeDoorId, setActiveDoorId] = useState<string | null>(null);
  const [enteredFromDoor, setEnteredFromDoor] = useState(false);
  const [lightsOn, setLightsOn] = useState(true);
  const [contactOpen, setContactOpen] = useState(false);

  const activeDoor = portfolioData.doors.find((d) => d.id === activeDoorId) ?? null;

  const handleSelectHome = () => {
    setActiveDoorId(null);
    setEnteredFromDoor(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnterFromDoor = (doorId: string) => {
    setEnteredFromDoor(true);
    setActiveDoorId(doorId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectDoorDirect = (doorId: string) => {
    setEnteredFromDoor(true);
    setActiveDoorId(doorId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToDoors = () => {
    setActiveDoorId(null);
    setEnteredFromDoor(false);
    window.setTimeout(() => {
      document.getElementById('doors')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleScrollToSection = (sectionId: string) => {
    if (activeDoorId !== null) {
      setActiveDoorId(null);
      setEnteredFromDoor(false);
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`relative min-h-screen transition-colors duration-700 ${
        lightsOn ? 'bg-[#100f0e]' : 'bg-[#090807]'
      } text-[#f5f0eb]`}
    >
      {/* Subtle tactile analog film grain overlay */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-[60] opacity-[0.032]"
      />
      <Navbar
        activeDoorId={activeDoorId}
        lightsOn={lightsOn}
        onToggleLights={() => setLightsOn((v) => !v)}
        onSelectHome={handleSelectHome}
        onScrollToSection={handleScrollToSection}
        onOpenContact={() => setContactOpen(true)}
      />

      {activeDoor ? (
        <ProjectRoom
          door={activeDoor}
          enteredFromDoor={enteredFromDoor}
          onBackToDoors={handleBackToDoors}
          onSelectDoor={handleSelectDoorDirect}
        />
      ) : (
        <main>
          <Hero
            lightsOn={lightsOn}
            onOpenContact={() => setContactOpen(true)}
            onReadStory={() => handleScrollToSection('journey')}
            onExploreDoors={() => handleScrollToSection('doors')}
          />

          <DoorsSection onEnterDoor={handleEnterFromDoor} />

          <SolarJourney />

          <SkillsAndContact
            onOpenContact={() => setContactOpen(true)}
            onSelectDoor={handleSelectDoorDirect}
            onScrollToSection={handleScrollToSection}
          />
        </main>
      )}

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

      <VenomMagneticLayer />
    </div>
  );
}

export default App;
