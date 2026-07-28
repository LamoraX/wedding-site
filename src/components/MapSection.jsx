import { motion } from 'framer-motion'

const LAT = 9.0404430
const LNG = 76.7031980

export default function MapSection() {
  return (
    <section id="map" className="bg-ivory px-6 py-24">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <p className="font-body uppercase tracking-widest2 text-xs text-maroon mb-3">Getting There</p>
        <h2 className="font-display text-4xl sm:text-5xl text-ink">Find Your Way</h2>
        <p className="font-body text-ink/60 mt-4">
          Reception at the Groom's Residence
        </p>

        <p className="font-body text-sm text-ink/45 mt-2 leading-relaxed">
          Allappattu Veedu<br />
          Cherumangadu, Puthoor, Kollam
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto gold-frame overflow-hidden"
      >
        <iframe
          title="Wedding venue map"
          className="w-full h-[340px] sm:h-[420px] grayscale-[15%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${LAT},${LNG}&z=15&output=embed`}
        />
      </motion.div>

      <div className="text-center mt-6">
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-body uppercase tracking-widest2 text-xs text-maroon border-b border-maroon/40 pb-1 hover:border-maroon transition-colors"
        >
          Open Directions
        </a>
      </div>
    </section>
  )
}
