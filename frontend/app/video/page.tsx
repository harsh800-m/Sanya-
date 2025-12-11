'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaArrowLeft, FaLaptop, FaDownload } from 'react-icons/fa';
import siteConfig from '@/../config/site.json';

export default function VideoPage() {
  const [isMobile, setIsMobile] = useState(false);
  const { video } = siteConfig;

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 900);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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
            className="text-center space-y-4"
          >
            <h1 className="text-3xl md:text-5xl font-script handwritten text-charcoal">
              {video.title}
            </h1>
            <p className="text-sm md:text-base text-charcoal-light max-w-2xl mx-auto">
              {video.subtitle}
            </p>
          </motion.div>

          {/* Mobile warning banner */}
          {isMobile && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-blush rounded-pookie-lg p-6 shadow-pookie"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <FaLaptop className="text-5xl text-charcoal" />
                <p className="text-lg font-semibold text-charcoal">
                  {video.mobileBannerText}
                </p>
                {video.enableDownload && (
                  <a
                    href={video.videoPath}
                    download="sanya-birthday-video.mp4"
                    className="btn-pill bg-sunflower text-charcoal hover:bg-sunflower-dark"
                  >
                    <FaDownload />
                    <span>Download Video</span>
                  </a>
                )}
              </div>
            </motion.div>
          )}

          {/* Desktop video player */}
          {!isMobile && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-white rounded-pookie-lg shadow-pookie-lg overflow-hidden"
            >
              <div className="aspect-video relative">
                <video
                  className="w-full h-full"
                  controls
                  preload="metadata"
                  poster="/media/video-poster.jpg"
                  onError={(e) => {
                    console.error('Video failed to load:', e);
                  }}
                >
                  <source src={video.videoPath} type="video/mp4" />
                  <p className="p-8 text-center text-charcoal-light">
                    Your browser doesn't support video playback.
                    {video.enableDownload && (
                      <a
                        href={video.videoPath}
                        download
                        className="block mt-4 text-blush-dark underline"
                      >
                        Download the video instead
                      </a>
                    )}
                  </p>
                </video>
              </div>

              {/* Video controls hint */}
              <div className="p-4 bg-cream-light text-center">
                <p className="text-sm text-charcoal-light">
                  Made with love just for you 💛
                </p>
              </div>
            </motion.div>
          )}

          {/* Fallback message if video not found */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-center text-sm text-charcoal-light"
          >
            <p>
              Video not showing? Make sure <code className="bg-mint px-2 py-1 rounded">video.mp4</code> is in the{' '}
              <code className="bg-mint px-2 py-1 rounded">public/media/</code> folder.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex justify-center gap-4"
          >
            <Link
              href="/share"
              className="btn-pill bg-mint text-charcoal hover:bg-mint-dark"
            >
              Share This
            </Link>
            <Link href="/" className="btn-pill bg-sunflower text-charcoal hover:bg-sunflower-dark">
              Back to Home
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
