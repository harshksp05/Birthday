import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Smile, Heart, Star, Sparkles, Sun, Laugh } from 'lucide-react';
import { siteConfig } from '../config/content';

const iconMap = {
  smile: Smile,
  heart: Heart,
  star: Star,
  sparkles: Sparkles,
  sun: Sun,
  laugh: Laugh,
};

function ReasonCard({ reason, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = iconMap[reason.icon] || Heart;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
      whileHover={{ scale: 1.05, y: -6 }}
      className="relative p-6 rounded-2xl text-center cursor-default group"
      style={{
        background: 'rgba(255,255,255,0.55)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,107,129,0.2)',
        boxShadow: '0 4px 24px rgba(255,77,109,0.12)',
      }}
    >
      {/* Icon */}
      <motion.div
        className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4"
        style={{ background: 'linear-gradient(135deg, #FF6B81, #FFD166)' }}
        whileHover={{ rotate: [0, -10, 10, -5, 0] }}
        transition={{ duration: 0.5 }}
      >
        <Icon size={24} color="white" />
      </motion.div>

      <h3 className="font-playfair font-bold text-lg text-rose-700 mb-2">{reason.title}</h3>
      <p className="font-poppins text-sm text-pink-600 leading-relaxed">{reason.description}</p>

      {/* Hover hearts */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-pink-400 text-lg">
        ❤️
      </div>
    </motion.div>
  );
}

export default function LoveReasonsSection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-60px' });
  const { loveReasons } = siteConfig;

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-4xl mb-3"
            aria-hidden="true"
          >
            💝
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-great-vibes text-5xl sm:text-6xl text-rose-600 mb-3"
          >
            {loveReasons.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-playfair italic text-pink-700 text-lg"
          >
            {loveReasons.subtitle}
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loveReasons.reasons.map((reason, i) => (
            <ReasonCard key={i} reason={reason} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
