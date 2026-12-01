import { useEffect, useState } from "react";
import IntroSplash from "./components/IntroSplash.jsx";
import Hero from "./components/Hero.jsx";
import FamilyStory from "./components/FamilyStory.jsx";
import WeddingDetails from "./components/WeddingDetails.jsx";
import HiddenInvite from "./components/HiddenInvite.jsx";
import Gallery from "./components/Gallery.jsx";
import RsvpSection from "./components/RsvpSection.jsx";
import NewHomeGift from "./components/NewHomeGift.jsx";
import Footer from "./components/Footer.jsx";
import MusicPlayer from "./components/MusicPlayer.jsx";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const [interactionReady, setInteractionReady] = useState(false);

  useEffect(() => {
    if (showSplash && !interactionReady) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [showSplash, interactionReady]);

  useEffect(() => {
    const sections = document.querySelectorAll(
      ".invitation-hero, .story-gallery, .wishes-section"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "is-performance-visible",
            entry.isIntersecting
          );
        });
      },
      { rootMargin: "160px 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1A100B] flex justify-center items-center overflow-x-clip relative font-sans">
      <MusicPlayer
        audioUrl={`${import.meta.env.BASE_URL}assets/music.mp3`}
        isOpened={isOpening}
      />
      <main className="invitation-shell relative w-full max-w-md mx-auto min-h-screen bg-[#FAF6F0] border-x border-[#C9A46A]/30 shadow-[0_0_80px_rgba(74,57,47,0.15)] z-10 bg-fixed bg-cover bg-center">
        <Hero
          isVisible={isOpening}
          key={isOpening ? "hero-revealed" : "hero-waiting"}
        />
        <div className="shared-family-background">
          <div className="shared-family-background__fixed" aria-hidden="true" />
          <FamilyStory />
          <WeddingDetails />
        </div>
        <HiddenInvite />
        <Gallery />
        <div className="shared-rsvp-background">
          <RsvpSection />
          <NewHomeGift />
        </div>
        <Footer />
      </main>
      <IntroSplash
        showSplash={showSplash}
        onOpening={() => setIsOpening(true)}
        onInteractionReady={() => setInteractionReady(true)}
        onOpen={() => {
          setShowSplash(false);
        }}
      />
    </div>
  );
}
