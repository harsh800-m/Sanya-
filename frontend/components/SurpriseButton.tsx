'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import siteConfig from '@/../config/site.json';

export default function SurpriseButton() {
  const [clicked, setClicked] = useState(false);
  const { theme } = siteConfig;

  if (!theme.enableConfetti) return null;

  const handleClick = () => {
    setClicked(true);

    // Trigger confetti
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#FFF1C6', '#FFDDE6', '#CFF7E6', '#FFE89D', '#FFC0D0'],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });

    fire(0.2, {
      spread: 60,
    });

    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });

    // Reset after animation
    setTimeout(() => setClicked(false), 3000);
  };

  return (
    <motion.button
      onClick={handleClick}
      className="btn-pill bg-sunflower text-charcoal hover:bg-sunflower-dark pookie-glow"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={clicked ? { scale: [1, 1.2, 1] } : {}}
      transition={{ duration: 0.3 }}
      disabled={clicked}
    >
      <span className="text-2xl">✨</span>
      <span className="font-semibold">
        {clicked ? 'Yay!' : 'Click for a Surprise'}
      </span>
    </motion.button>
  );
}
