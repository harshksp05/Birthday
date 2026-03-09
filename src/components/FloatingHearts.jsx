import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const HEARTS = ['❤️', '💕', '💗', '💓', '💖', '🌸', '✨'];

function FloatingHeart({ delay, duration, x, size, emoji }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: `${x}%`, bottom: '-2rem', fontSize: size }}
      initial={{ y: 0, opacity: 0, rotate: -15 }}
      animate={{
        y: [0, -window.innerHeight - 100],
        opacity: [0, 0.9, 0.9, 0],
        rotate: ['-15deg', '15deg', '-10deg', '12deg'],
        x: [0, 20, -20, 10, -10],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {emoji}
    </motion.div>
  );
}

export default function FloatingHearts({ count = 18 }) {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 8,
      x: Math.random() * 100,
      size: `${1 + Math.random() * 1.5}rem`,
      emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
    }));
    setHearts(generated);
  }, [count]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((h) => (
        <FloatingHeart key={h.id} {...h} />
      ))}
    </div>
  );
}
