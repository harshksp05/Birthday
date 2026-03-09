import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import ReactConfetti from 'react-confetti';
import { useWindowSize } from '../hooks/useWindowSize';
import { siteConfig } from '../config/content';

function Candle({ blown, index }) {
  return (
    <div className="flex flex-col items-center" style={{ marginTop: '-12px' }}>
      {/* Flame */}
      {!blown && (
        <motion.div
          className="relative"
          animate={{ scaleY: [1, 1.3, 0.85, 1.2, 1], scaleX: [1, 0.85, 1.1, 0.9, 1] }}
          transition={{ duration: 0.6 + index * 0.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div
            style={{
              width: '10px',
              height: '18px',
              background: 'radial-gradient(ellipse at 50% 100%, #FFD166 30%, #FF6B35 70%, transparent 100%)',
              borderRadius: '50% 50% 20% 20%',
              filter: 'drop-shadow(0 0 6px #FFD166)',
            }}
          />
        </motion.div>
      )}
      {blown && (
        <div
          style={{ width: '10px', height: '18px' }}
          className="flex items-center justify-center text-gray-400 text-xs"
        >
          ~
        </div>
      )}
      {/* Wax */}
      <div
        style={{
          width: '12px',
          height: '52px',
          background: `linear-gradient(to bottom, ${['#FF6B81','#FFD166','#F8E8FF','#FF4D6D','#b5e8ff'][index % 5]}, rgba(255,255,255,0.7))`,
          borderRadius: '3px',
        }}
      />
    </div>
  );
}

export default function BirthdayCakeSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [blown, setBlown] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const { width, height } = useWindowSize();
  const { cake } = siteConfig;

  const handleBlow = () => {
    if (blown) return;
    setBlown(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {showConfetti && (
        <ReactConfetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={300}
          colors={['#FF6B81', '#FF4D6D', '#FFD166', '#F8E8FF', '#ffffff']}
        />
      )}

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, rgba(248,232,255,0.6) 0%, rgba(255,245,247,0.9) 100%)' }}
      />

      <div ref={ref} className="relative z-10 max-w-lg mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-great-vibes text-5xl sm:text-6xl text-rose-600 mb-3"
        >
          {cake.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-playfair italic text-pink-700 mb-10"
        >
          {cake.subtitle}
        </motion.p>

        {/* Cake illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.7, type: 'spring' }}
          className="flex flex-col items-center mb-8"
        >
          {/* Candles row */}
          <div className="flex gap-4 mb-0 items-end">
            {Array.from({ length: cake.candles }).map((_, i) => (
              <Candle key={i} blown={blown} index={i} />
            ))}
          </div>

          {/* Cake body */}
          <div
            style={{
              width: '220px',
              background: 'linear-gradient(135deg, #FF6B81 0%, #FFD166 100%)',
              borderRadius: '12px 12px 8px 8px',
              padding: '10px 16px 14px',
              boxShadow: '0 8px 32px rgba(255,77,109,0.25)',
              position: 'relative',
            }}
          >
            {/* Frosting drips */}
            <div className="flex justify-around mb-2" aria-hidden="true">
              {['white','white','white','white','white'].map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: '14px',
                    height: '18px',
                    background: 'rgba(255,255,255,0.9)',
                    borderRadius: '0 0 8px 8px',
                    marginTop: '-16px',
                  }}
                />
              ))}
            </div>
            <p className="font-great-vibes text-white text-2xl text-center">Happy Birthday</p>
            <div className="flex justify-center gap-2 mt-1">
              {['💖','🌸','💖'].map((e, i) => <span key={i}>{e}</span>)}
            </div>
          </div>

          {/* Cake base */}
          <div
            style={{
              width: '240px',
              height: '30px',
              background: 'linear-gradient(90deg, #FF4D6D, #FFD166)',
              borderRadius: '0 0 12px 12px',
              boxShadow: '0 4px 12px rgba(255,77,109,0.2)',
            }}
          />
        </motion.div>

        {/* Blow button / success message */}
        {!blown ? (
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBlow}
            className="font-poppins font-semibold text-white px-8 py-4 rounded-full text-lg cursor-pointer shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #FF4D6D 0%, #FFD166 100%)',
              boxShadow: '0 4px 20px rgba(255,77,109,0.4)',
            }}
          >
            {cake.blowButtonText}
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="font-great-vibes text-3xl text-rose-500"
          >
            {cake.blownMessage}
          </motion.div>
        )}
      </div>
    </section>
  );
}
