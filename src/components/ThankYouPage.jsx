
import { motion } from 'framer-motion'
import Ornament from './Ornament.jsx'

const message =
  'THANK YOU FOR CELEBRATING WITH US · YOUR PRESENCE, BLESSINGS & WISHES MEAN THE WORLD TO US · WITH LOVE, AROMAL & PARVATHY ·'

export default function ThankYouPage() {
  return (
    <section className="relative min-h-[100svh] bg-palmdeep text-ivory flex flex-col items-center justify-center text-center px-6 py-24 overflow-hidden">

      {/* Subtle ornamental border */}
      <div className="absolute inset-4 sm:inset-7 border border-gold/25 pointer-events-none" />
      <div className="absolute inset-6 sm:inset-10 border border-gold/15 pointer-events-none" />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <p className="font-body uppercase tracking-widest2 text-[11px] sm:text-xs text-goldlight mb-7">
          With heartfelt gratitude
        </p>

        <Ornament
          className="w-24 sm:w-28 mx-auto mb-7"
          color="#E4C878"
        />

        <h1 className="font-display text-5xl sm:text-7xl text-ivory leading-tight">
          Thank You
        </h1>

        <p className="font-script text-goldlight text-3xl sm:text-4xl mt-5">
          For being part of our beginning.
        </p>

        <p className="font-body text-ivory/80 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto mt-9">
          To everyone who joined us, celebrated with us, showered us
          with blessings, or sent their warm wishes — thank you.

          Your presence and affection made our wedding celebrations
          truly unforgettable. We will cherish these memories
          for a lifetime.
        </p>

        <Ornament
          className="w-20 mx-auto mt-9 mb-5"
          color="#E4C878"
        />

        <p className="font-script text-2xl sm:text-3xl text-goldlight">
          With love, Aromal &amp; Parvathy
        </p>
      </motion.div>

      {/* Scrolling marquee - top banner */}
        <div className="absolute top-0 left-0 z-20 w-full overflow-hidden border-y border-gold/20 bg-ivory/10 py-3 backdrop-blur-sm">
        <motion.div
            className="flex w-max whitespace-nowrap"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
            duration: 32,
            ease: 'linear',
            repeat: Infinity
            }}
        >
            {[0, 1].map((copy) => (
            <span
                key={copy}
                aria-hidden={copy === 1}
                className="font-body uppercase tracking-widest2 text-[10px] sm:text-xs text-goldlight px-4"
            >
                {message}&nbsp;&nbsp;&nbsp;&nbsp;
            </span>
            ))}
        </motion.div>
        </div>

      {/* Scroll indicator */}
      <a
        href="#home"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 font-body uppercase tracking-widest2 text-[10px] text-ivory/65 hover:text-goldlight transition-colors"
      >
        Scroll to revisit our celebrations ↓
      </a>

    </section>
  )
}
