import { motion } from 'framer-motion';
import { siteConfig } from '../config/content';

export default function Footer() {
  const { footer } = siteConfig;
  return (
    <footer className="relative py-10 px-6 text-center overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(0deg, rgba(255,77,109,0.15) 0%, transparent 100%)' }}
      />
      <div className="relative z-10">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-block text-3xl mb-3"
          aria-hidden="true"
        >
          ❤️
        </motion.div>
        <p className="font-playfair italic text-pink-700 text-base sm:text-lg">{footer.text}</p>
        <p className="font-poppins text-pink-400 text-xs mt-2">© {footer.year}</p>
      </div>
    </footer>
  );
}
