import { motion } from 'framer-motion'
import Ornament from './Ornament.jsx'

const LAT = 9.0404430
const LNG = 76.7031980

function EventCard({ eyebrow, title, date, day, venue, note, dark }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7 }}
      className={`gold-frame px-8 py-12 sm:px-14 sm:py-16 text-center max-w-md w-full ${
        dark ? 'bg-palmdeep text-ivory' : 'bg-ivory text-ink'
      }`}
    >
      <p className={`font-body uppercase tracking-widest2 text-[11px] mb-4 ${dark ? 'text-goldlight' : 'text-maroon'}`}>
        {eyebrow}
      </p>
      <h3 className="font-display text-3xl sm:text-4xl mb-2">{title}</h3>
      <Ornament className="w-16 mx-auto my-5" color={dark ? '#E4C878' : '#C89B3C'} />
      <p className="font-display text-xl sm:text-2xl">{day}</p>
      <p className={`font-body text-sm mt-1 ${dark ? 'text-ivory/70' : 'text-ink/60'}`}>{date}</p>
      <div className="font-body mt-6 text-base sm:text-lg">
        {venue}
      </div>
      {note && (
  <div className={`font-body text-sm mt-3 space-y-3 ${dark ? 'text-ivory/60' : 'text-ink/55'}`}>
    {Array.isArray(note)
      ? note.map((paragraph, index) => <p key={index}>{paragraph}</p>)
      : <p>{note}</p>}
  </div>
)}
    </motion.div>
  )
}

export default function Events() {
  return (
    <>
      <section id="ceremony" className="bg-ivory flex items-center justify-center px-6 py-24">
        <EventCard
          eyebrow="Our Wedding"
          title="Wedding Ceremony"
          day="Sunday, 13 September 2026"
          date="25 Chingam 1202 • Between 7:00 AM and 8:00 AM"
          venue="Guruvayur Sree Krishna Temple"
          note={[
                      "Our wedding will be solemnized at the sacred precincts of Guruvayur Sree Krishna Temple.",
                      "We are grateful for your good wishes and blessings as we begin this new chapter together."
                    ]}
        />
      </section>

      <div className="kasavu-rule mx-auto w-full" />

      <section id="reception" className="bg-palmdeep flex items-center justify-center px-6 py-24">
        <EventCard
          dark
          eyebrow="Reception Invitation"
          title="Wedding Reception"
          day="Tuesday, 15 September 2026"
          date="3:30 PM – 9:00 PM"
          venue={
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-goldlight underline-offset-4 hover:opacity-80 transition"
            >
              Aromal&apos;s Residence
            </a>
          }
          note="It would be our pleasure to celebrate with you at the reception. We look forward to sharing this joyous evening with you."
        />
      </section>
    </>
  )
}
