import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import ReactConfetti from 'react-confetti';
import { useWindowSize } from '../hooks/useWindowSize';
import { siteConfig } from '../config/content';

function ExplodingHeart({ x, y, emoji }) {
  return (
    <motion.div
      className="fixed pointer-events-none text-3xl z-50"
      style={{ left: x, top: y }}
      initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
      animate={{
        opacity: [1, 1, 0],
        scale: [0, 1.5, 1],
        x: (Math.random() - 0.5) * 200,
        y: -(80 + Math.random() * 120),
      }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      {emoji}
    </motion.div>
  );
}

export default function SurpriseSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [revealed, setRevealed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [explodingHearts, setExplodingHearts] = useState([]);
  const { width, height } = useWindowSize();
  const { surprise } = siteConfig;

  const HEART_EMOJIS = ['❤️', '💕', '💗', '💓', '💖', '🌸', '✨', '💝'];

  const handleSurprise = (e) => {
    if (revealed) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const newHearts = Array.from({ length: 16 }, (_, i) => ({
      id: Date.now() + i,
      x: cx,
      y: cy,
      emoji: HEART_EMOJIS[i % HEART_EMOJIS.length],
    }));
    setExplodingHearts(newHearts);

    setRevealed(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 6000);
    setTimeout(() => setExplodingHearts([]), 1500);
  };

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {showConfetti && (
        <ReactConfetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={350}
          colors={['#FF6B81', '#FF4D6D', '#FFD166', '#F8E8FF', '#ffffff', '#ff9fb3']}
        />
      )}

      {/* Exploding hearts */}
      <AnimatePresence>
        {explodingHearts.map((h) => (
          <ExplodingHeart key={h.id} {...h} />
        ))}
      </AnimatePresence>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, rgba(255,245,247,0.7) 0%, rgba(248,232,255,0.9) 100%)' }}
      />

      <div ref={ref} className="relative z-10 max-w-xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-great-vibes text-4xl sm:text-5xl text-rose-600 mb-10"
        >
          {surprise.title}
        </motion.h2>

        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.button
              key="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              onClick={handleSurprise}
              className="font-poppins font-semibold text-white px-10 py-5 rounded-full text-xl cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #FF4D6D 0%, #FFD166 100%)',
                boxShadow: '0 6px 30px rgba(255,77,109,0.45)',
              }}
            >
              {surprise.buttonText}
            </motion.button>
          ) : (
            <motion.div
              key="reveal"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="p-8 rounded-3xl"
              style={{
                background: 'rgba(255,255,255,0.65)',
                backdropFilter: 'blur(16px)',
                border: '2px solid rgba(255,107,129,0.3)',
                boxShadow: '0 8px 40px rgba(255,77,109,0.2)',
              }}
            >
              <div className="text-5xl mb-4">💖</div>
              <h3 className="font-great-vibes text-3xl text-rose-600 mb-4">{surprise.revealTitle}</h3>
              <p className="font-playfair italic text-pink-800 text-lg leading-relaxed">
                {surprise.revealMessage}
              </p>
              <div className="mt-6 text-3xl">✨ 💕 ✨</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
