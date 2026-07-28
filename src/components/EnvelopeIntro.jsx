import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function EnvelopeIntro({ onOpen }) {
  const [opening, setOpening] = useState(false)

  const handleOpen = () => {
    if (opening) return
    setOpening(true)
    // give the flap + seal animation time to play before revealing the site
    setTimeout(onOpen, 1500)
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-palmdeep"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        <div className="relative w-[280px] h-[190px] sm:w-[340px] sm:h-[230px]" style={{ perspective: 1200 }}>
          {/* envelope body */}
          <motion.div
            className="absolute inset-0 bg-ivory gold-frame shadow-2xl"
            initial={{ y: 0 }}
            animate={opening ? { y: -6 } : { y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <div className="w-full h-full flex flex-col items-center justify-end pb-5 px-4">
              <p className="font-script text-maroon text-lg sm:text-xl tracking-wideish text-center px-3 leading-tight">
                Dr. Aromal &amp; Dr. Parvathy
              </p>

              <p className="font-body text-[10px] sm:text-[11px] text-ink/60 tracking-widest2 uppercase mt-1 text-center px-3">
                Request the honour
              </p>
            </div>
          </motion.div>

          {/* left/right envelope side folds */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute left-0 top-0 w-1/2 h-full bg-ivorydeep" style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }} />
            <div className="absolute right-0 top-0 w-1/2 h-full bg-ivorydeep" style={{ clipPath: 'polygon(100% 0, 0 50%, 100% 100%)' }} />
          </div>

          {/* top flap, opens like a real envelope */}
          <motion.div
            className="absolute top-0 left-0 w-full h-1/2 origin-top"
            style={{
              background: 'linear-gradient(135deg, #F0E6CE, #E4C878)',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              transformStyle: 'preserve-3d',
              zIndex: 20,
            }}
            animate={opening ? { rotateX: 180 } : { rotateX: 0 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
          />

          {/* wax seal */}
          <motion.button
            onClick={handleOpen}
            aria-label="Open the wedding invitation"
            className="absolute left-1/2 top-1/2 w-16 h-16 rounded-full bg-maroon text-goldlight flex items-center justify-center font-script text-xl shadow-lg border border-gold/60 cursor-pointer"
            style={{ zIndex: 30 }}
            initial={{ x: '-50%', y: '-50%', scale: 1 }}
            animate={opening ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.5 }}
          >
            A&nbsp;P
          </motion.button>
        </div>

        {!opening && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute bottom-14 text-ivory/70 font-body text-xs tracking-widest2 uppercase"
          >
            Tap the seal to open
          </motion.p>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
