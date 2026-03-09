import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/content';

const textVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.4, duration: 0.8, ease: 'easeOut' },
  }),
};

const glowVariants = {
  idle: { boxShadow: '0 0 20px 5px rgba(255,107,129,0.4)' },
  pulse: { boxShadow: '0 0 60px 20px rgba(255,107,129,0.6)' },
};

export default function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden">
      {/* Glowing backdrop */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,107,129,0.25) 0%, rgba(248,232,255,0.15) 60%, transparent 100%)',
          pointerEvents: 'none',
        }}
        variants={glowVariants}
        initial="idle"
        animate="pulse"
        transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Decorative top icon */}
        <motion.div
          custom={0}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="text-6xl mb-4"
          aria-hidden="true"
        >
          🌹
        </motion.div>

        {/* Main heading */}
        <motion.h1
          custom={1}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="font-great-vibes text-5xl sm:text-7xl md:text-8xl text-rose-600 drop-shadow-lg leading-tight mb-4"
        >
          {hero.heading}
        </motion.h1>

        {/* Subheading */}
        <motion.p
          custom={2}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="font-playfair italic text-xl sm:text-2xl md:text-3xl text-pink-700 mb-4"
        >
          {hero.subheading}
        </motion.p>

        {/* Tagline */}
        <motion.p
          custom={3}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="font-poppins text-base sm:text-lg text-pink-500 tracking-widest uppercase mb-10"
        >
          {hero.tagline}
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          custom={4}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-2 text-pink-400"
        >
          <span className="text-sm font-poppins tracking-wider">Scroll down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={28} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
