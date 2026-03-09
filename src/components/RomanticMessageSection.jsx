import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { siteConfig } from '../config/content';

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: 'easeOut' },
  }),
};

export default function RomanticMessageSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { message } = siteConfig;

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Subtle background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,245,247,0) 0%, rgba(255,245,247,0.85) 40%, rgba(248,232,255,0.85) 100%)',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-2xl mx-auto text-center">
        {/* Decorative hearts */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-4xl mb-6"
          aria-hidden="true"
        >
          💌
        </motion.div>

        {/* Salutation */}
        <motion.p
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="font-great-vibes text-3xl sm:text-4xl text-rose-500 mb-6"
        >
          {message.salutation}
        </motion.p>

        {/* Message lines */}
        <div className="space-y-3 mb-8">
          {message.lines.map((line, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              custom={i + 2}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="font-playfair italic text-lg sm:text-xl text-pink-800"
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* Closing */}
        <motion.p
          variants={fadeUp}
          custom={message.lines.length + 2}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="font-great-vibes text-4xl sm:text-5xl text-rose-600"
        >
          {message.closing}
        </motion.p>

        {/* Floating mini hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {['💗', '💕', '❤️', '💖'].map((emoji, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl opacity-30"
              style={{ left: `${20 + i * 20}%`, top: `${10 + i * 15}%` }}
              animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.7, ease: 'easeInOut' }}
            >
              {emoji}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
