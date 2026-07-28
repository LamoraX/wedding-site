import { motion } from 'framer-motion'
import Ornament from './Ornament.jsx'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] flex flex-col items-center justify-center bg-ivory px-6 text-center overflow-hidden">
      {/* faint ambient gopuram silhouette, large, behind content */}
      <Ornament className="absolute -top-4 w-[520px] max-w-none opacity-[0.06]" color="#7A1F2B" />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="font-body uppercase tracking-widest2 text-xs sm:text-sm text-maroon mb-6"
      >
        Together with their families
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="font-display text-ink text-5xl sm:text-7xl leading-[1.05] text-shadow-soft"
      >
        Dr. Aromal S
        <span className="block font-script text-gold text-3xl sm:text-4xl my-3 sm:my-4">&amp;</span>
        Dr. A Parvathy Praveen
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.5 }}
        className="mt-8"
      >
        <Ornament className="w-24 mx-auto" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.65 }}
        className="font-body text-ink/70 mt-6 tracking-wideish text-sm sm:text-base"
      >
        13 September 2026 · Guruvayoor, Kerala
      </motion.p>

      <motion.a
        href="#ceremony"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 1 }}
        className="mt-14 font-body text-[11px] tracking-widest2 uppercase text-ink/50 hover:text-maroon transition-colors"
      >
        Scroll to begin ↓
      </motion.a>
    </section>
  )
}
