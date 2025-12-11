'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { FaArrowLeft, FaHeart } from 'react-icons/fa';
import Sunflower from '@/components/Sunflower';
import siteConfig from '@/../config/site.json';

export default function WishesPage() {
  const [revealed, setRevealed] = useState(false);
  const { wishes } = siteConfig;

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
        <div className="max-w-2xl w-full space-y-8">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-script handwritten text-charcoal mb-4">
              Birthday Wishes
            </h1>
            <p className="text-charcoal-light">
              A little note just for you 💌
            </p>
          </motion.div>

          {/* Wish card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-white rounded-pookie-lg shadow-pookie-lg p-8 md:p-12 relative overflow-hidden"
          >
            {/* Decorative corner stickers */}
            <div className="sticker top-4 right-4 text-3xl">✨</div>
            <div className="sticker bottom-4 left-4 text-2xl">💛</div>

            {/* Main message */}
            <div className="relative z-10 space-y-6">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-lg md:text-xl text-charcoal leading-relaxed"
              >
                {wishes.cardMessage}
              </motion.p>

              {/* Hidden line reveal */}
              {wishes.sunflowerReveal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="pt-6 border-t border-blush"
                >
                  <p className="text-sm text-charcoal-light mb-4 text-center">
                    Click the sunflower for something extra ↓
                  </p>
                  <div className="flex justify-center mb-4">
                    <Sunflower
                      size="medium"
                      animated={!revealed}
                      onClick={() => setRevealed(true)}
                    />
                  </div>

                  {revealed && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="text-center"
                    >
                      <p className="text-lg handwritten text-blush-dark">
                        {wishes.hiddenLine}
                      </p>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                        className="mt-4 text-4xl"
                      >
                        <FaHeart className="inline text-blush-dark animate-pulse" />
                      </motion.div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Signature */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="pt-6 text-right"
              >
                <p className="text-xl handwritten text-charcoal-light">
                  With love 💛
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Next page hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="text-center"
          >
            <Link
              href="/moments"
              className="btn-pill bg-mint text-charcoal hover:bg-mint-dark inline-flex items-center gap-2"
            >
              <span>See Our Moments</span>
              <span>→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
