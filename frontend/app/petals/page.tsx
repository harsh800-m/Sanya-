'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import siteConfig from '@/../config/site.json';

export default function PetalsPage() {
  const [revealedPetals, setRevealedPetals] = useState<number[]>([]);
  const { petals } = siteConfig;

  const handlePetalClick = (index: number) => {
    if (!revealedPetals.includes(index)) {
      setRevealedPetals([...revealedPetals, index]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handlePetalClick(index);
    }
  };

  return (
    <main className="min-h-screen p-6 flex flex-col">
      {/* Back button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-charcoal hover:text-charcoal-light transition-colors mb-8"
        >
          <FaArrowLeft />
          <span>Back to Home</span>
        </Link>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-4xl w-full space-y-8">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-script handwritten text-charcoal mb-4">
              {petals.title}
            </h1>
            <p className="text-charcoal-light">{petals.subtitle}</p>
          </motion.div>

          {/* Petals grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-6"
          >
            {petals.messages.map((message, index) => (
              <PetalCard
                key={index}
                index={index}
                message={message}
                isRevealed={revealedPetals.includes(index)}
                onClick={() => handlePetalClick(index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
              />
            ))}
          </motion.div>

          {/* Progress indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-center"
          >
            <p className="text-sm text-charcoal-light mb-4">
              {revealedPetals.length === petals.messages.length ? (
                <span className="text-blush-dark font-semibold">
                  You found all the messages! 🌻
                </span>
              ) : (
                `${revealedPetals.length} / ${petals.messages.length} petals revealed`
              )}
            </p>

            {revealedPetals.length === petals.messages.length && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Link
                  href="/video"
                  className="btn-pill bg-sunflower text-charcoal hover:bg-sunflower-dark inline-flex items-center gap-2"
                >
                  <span>Watch the Video</span>
                  <span>→</span>
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
}

interface PetalCardProps {
  index: number;
  message: string;
  isRevealed: boolean;
  onClick: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
}

function PetalCard({
  index,
  message,
  isRevealed,
  onClick,
  onKeyPress,
}: PetalCardProps) {
  const colors = [
    'bg-sunflower hover:bg-sunflower-dark',
    'bg-blush hover:bg-blush-dark',
    'bg-mint hover:bg-mint-dark',
  ];
  const colorClass = colors[index % colors.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={!isRevealed ? { scale: 1.05, rotate: 5 } : {}}
      whileTap={!isRevealed ? { scale: 0.95 } : {}}
      className="relative"
    >
      <button
        onClick={onClick}
        onKeyPress={onKeyPress}
        disabled={isRevealed}
        className={`
          w-full h-40 md:h-48 rounded-pookie-lg shadow-pookie
          ${colorClass}
          transition-all duration-300 relative overflow-hidden
          ${!isRevealed ? 'cursor-pointer' : 'cursor-default'}
          focus:outline-none focus:ring-2 focus:ring-blush focus:ring-offset-2
        `}
        aria-label={`Petal ${index + 1}${isRevealed ? `: ${message}` : ''}`}
        aria-pressed={isRevealed}
      >
        {!isRevealed ? (
          <div className="flex flex-col items-center justify-center h-full p-4">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl mb-2"
            >
              🌻
            </motion.div>
            <p className="text-sm font-semibold text-charcoal">
              Petal {index + 1}
            </p>
            <p className="text-xs text-charcoal-light mt-1">Click to reveal</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="flex items-center justify-center h-full p-4"
          >
            <p className="text-base md:text-lg text-center text-charcoal font-medium leading-relaxed">
              {message}
            </p>
          </motion.div>
        )}

        {isRevealed && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="absolute top-2 right-2 text-2xl"
          >
            ✨
          </motion.div>
        )}
      </button>
    </motion.div>
  );
}
