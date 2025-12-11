'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Sunflower from '@/components/Sunflower';
import Polaroid from '@/components/Polaroid';
import SurpriseButton from '@/components/SurpriseButton';
import siteConfig from '@/../config/site.json';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const { hero, site } = siteConfig;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 rounded-full bg-blush/20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-mint/20 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </div>

      {/* Main content */}
      <div className="max-w-4xl w-full space-y-12 relative z-10">
        {/* Hero section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-script text-charcoal handwritten"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {hero.headline}
          </motion.h1>
          
          <motion.p
            className="text-lg md:text-xl text-charcoal-light max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {hero.subheadline}
          </motion.p>
        </motion.div>

        {/* Visual centerpiece */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 py-8">
          {/* Sunflower */}
          {hero.showSunflower && (
            <motion.div
              initial={{ opacity: 0, rotate: -10 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="relative"
            >
              <Sunflower size="large" animated />
            </motion.div>
          )}

          {/* Polaroid */}
          <motion.div
            initial={{ opacity: 0, rotate: 5, y: 20 }}
            animate={{ opacity: 1, rotate: 3, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="transform hover:rotate-0 transition-transform duration-300"
          >
            <Polaroid
              src={hero.polaroidImage}
              alt={`${site.recipientName} polaroid`}
              caption="You ✨"
            />
          </motion.div>
        </div>

        {/* Navigation cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <NavCard
            href="/wishes"
            title="💌 Birthday Wishes"
            description="A little note just for you"
            color="blush"
            delay={0.1}
          />
          <NavCard
            href="/moments"
            title="📸 Our Moments"
            description="Silly snapshots of us"
            color="mint"
            delay={0.2}
          />
          <NavCard
            href="/petals"
            title="🌻 Sunflower Petals"
            description="Pick a petal, read a message"
            color="sunflower"
            delay={0.3}
          />
          <NavCard
            href="/video"
            title="🎥 Special Video"
            description="Something I made for you"
            color="blush"
            delay={0.4}
          />
          <NavCard
            href="/share"
            title="🔗 Share"
            description="Share this page"
            color="mint"
            delay={0.5}
          />
        </motion.div>

        {/* Surprise button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex justify-center pt-8"
        >
          <SurpriseButton />
        </motion.div>
      </div>
    </main>
  );
}

interface NavCardProps {
  href: string;
  title: string;
  description: string;
  color: 'sunflower' | 'blush' | 'mint';
  delay?: number;
}

function NavCard({ href, title, description, color, delay = 0 }: NavCardProps) {
  const colorClasses = {
    sunflower: 'bg-sunflower hover:bg-sunflower-dark',
    blush: 'bg-blush hover:bg-blush-dark',
    mint: 'bg-mint hover:bg-mint-dark',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 + delay, duration: 0.4 }}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link
        href={href}
        className={`block p-6 rounded-pookie-lg ${colorClasses[color]} shadow-pookie hover:shadow-pookie-lg transition-all duration-300`}
      >
        <h3 className="text-xl font-semibold text-charcoal mb-2">{title}</h3>
        <p className="text-charcoal-light text-sm">{description}</p>
      </Link>
    </motion.div>
  );
}
