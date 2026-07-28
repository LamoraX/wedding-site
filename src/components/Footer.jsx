import Ornament from './Ornament.jsx'

export default function Footer() {
  return (
    <footer className="bg-ivory px-6 py-14 text-center">
      <Ornament className="w-14 mx-auto mb-4 opacity-70" />
      <p className="font-script text-maroon text-2xl">Dr. Aromal &amp; Dr. Parvathy</p>
      <p className="font-body text-ink/50 text-xs tracking-widest2 uppercase mt-3">
        13 &amp; 15 September 2026 · Guruvayoor, Kerala
      </p>
      <p className="font-body text-ink/30 text-[11px] mt-6">Made with love, for our family and friends.</p>
    </footer>
  )
}
