import { motion } from "framer-motion";

const photos = [
  '${import.meta.env.BASE_URL}gallery/01.jpg`,
  "${import.meta.env.BASE_URL}gallery/2.jpg",
  "${import.meta.env.BASE_URL}public/gallery/3.jpg",
  '${import.meta.env.BASE_URL}public/gallery/4.jpg',
  "/gallery/5.jpg",
  "/gallery/6.jpg",
];

function PhotoTile({ src, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group overflow-hidden gold-frame bg-ivorydeep"
    >
      <img
        src={src}
        alt={`Gallery ${index + 1}`}
        className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="bg-ivory px-6 py-24">
      <div className="max-w-5xl mx-auto text-center mb-14">
        <p className="font-body uppercase tracking-widest2 text-xs text-maroon mb-3">
          Moments
        </p>

        <h2 className="font-display text-4xl sm:text-5xl text-ink">
          Our Story So Far
        </h2>

        <p className="font-body text-ink/60 mt-4 max-w-2xl mx-auto">
          A few cherished moments that brought us to this beautiful beginning.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-5">
        {photos.map((src, index) => (
          <PhotoTile key={index} src={src} index={index} />
        ))}
      </div>
    </section>
  );
}