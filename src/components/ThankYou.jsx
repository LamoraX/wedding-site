import { motion } from 'framer-motion'
import Ornament from './Ornament.jsx'

// gentle falling petals, purely decorative, respects reduced-motion via global CSS
const petals = Array.from({ length: 14 })

export default function ThankYou({ name }) {
  return (
    <section className="relative bg-maroondeep px-6 py-28 overflow-hidden min-h-[70vh] flex items-center justify-center">
      {petals.map((_, i) => (
        <motion.span
          key={i}
          className="absolute w-2 h-2 rounded-full bg-goldlight/70"
          style={{ left: `${(i * 7.3) % 100}%`, top: '-5%' }}
          initial={{ y: '-10%', opacity: 0 }}
          animate={{ y: '110vh', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 6 + (i % 5), delay: i * 0.3, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative text-center max-w-md"
      >
        <Ornament className="w-20 mx-auto mb-6" color="#E4C878" />
        <h2 className="font-display text-4xl sm:text-5xl text-ivory mb-4">Thank You{name ? `, ${name.split(' ')[0]}` : ''}</h2>
        <p className="font-body text-ivory/70 text-sm sm:text-base leading-relaxed">
          Your response has been received with joy. We can't wait to celebrate this new
          beginning with you.
        </p>
        <p className="font-script text-goldlight text-2xl mt-8">Aromal &amp; Parvathy</p>
      </motion.div>
    </section>
  )
}
