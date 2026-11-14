import { useEffect, useRef, useState } from "react";
import EnvelopeIntro from "./components/EnvelopeIntro.jsx";
import ThankYouPage from "./components/ThankYouPage.jsx";
import Hero from "./components/Hero.jsx";
import Events from "./components/Events.jsx";
import Gallery from "./components/Gallery.jsx";
import MapSection from "./components/MapSection.jsx";
import RSVP from "./components/RSVP.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio("/music/wedding-theme.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.20;

    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const handleOpen = async () => {
    setOpened(true);

    try {
      await audioRef.current.play();
    } catch (err) {
      console.log(err);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;

    const nextMuted = !muted;
    setMuted(nextMuted);
    audioRef.current.muted = nextMuted;
  };

return (
  <>
    {!opened && <EnvelopeIntro onOpen={handleOpen} />}

    {opened && (
      <>
        <main className="font-body">
          {/* PAGE 1: Thank-you page */}
          <ThankYouPage />
          <Hero />
          <div className="kasavu-rule" />
          <Events />
          <div className="kasavu-rule" />
          <Gallery />
          <MapSection />
          <RSVP />
          <Footer />
        </main>

        <button
          onClick={toggleMute}
          className="fixed top-5 right-5 z-50
                     w-12 h-12 rounded-full
                     bg-ivory/90 shadow-lg
                     border border-gold/30
                     flex items-center justify-center"
        >
          {muted ? "🔇" : "🎵"}
        </button>
      </>
    )}
  </>
);
}