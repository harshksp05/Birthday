import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { siteConfig } from '../config/content';

const cardVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 30 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
};

function PhotoCard({ photo, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      whileHover={{ scale: 1.04, y: -4 }}
      className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer"
      style={{ background: 'rgba(255,245,247,0.6)' }}
    >
      <div className="overflow-hidden">
        <motion.img
          src={photo.src}
          alt={photo.alt}
          className="w-full h-56 sm:h-64 object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          loading="lazy"
        />
      </div>
      {/* Caption overlay */}
      <div
        className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'linear-gradient(to top, rgba(255,77,109,0.7) 0%, transparent 60%)' }}
      >
        <p className="text-white font-playfair italic text-sm">{photo.caption}</p>
      </div>
      {/* Heart badge */}
      <div className="absolute top-3 right-3 text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        💖
      </div>
    </motion.div>
  );
}

export default function PhotoMemoriesSection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-60px' });
  const { photos } = siteConfig;

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-4xl mb-3"
            aria-hidden="true"
          >
            📸
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-great-vibes text-5xl sm:text-6xl text-rose-600 mb-3"
          >
            {photos.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-playfair italic text-pink-700 text-lg"
          >
            {photos.subtitle}
          </motion.p>
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.items.map((photo, i) => (
            <PhotoCard key={i} photo={photo} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
