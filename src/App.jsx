import { useState } from 'react'
import EnvelopeIntro from './components/EnvelopeIntro.jsx'
import Hero from './components/Hero.jsx'
import Events from './components/Events.jsx'
import Gallery from './components/Gallery.jsx'
import MapSection from './components/MapSection.jsx'
import RSVP from './components/RSVP.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [opened, setOpened] = useState(false)

  return (
    <>
      {!opened && <EnvelopeIntro onOpen={() => setOpened(true)} />}

      {opened && (
        <main className="font-body">
          <Hero />
          <div className="kasavu-rule" />
          <Events />
          <div className="kasavu-rule" />
          <Gallery />
          <MapSection />
          <RSVP />
          <Footer />
        </main>
      )}
    </>
  )
}
