'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { FaArrowLeft, FaWhatsapp, FaCopy, FaCheck } from 'react-icons/fa';
import { SiInstagram } from 'react-icons/si';
import siteConfig from '@/../config/site.json';

export default function SharePage() {
  const [copied, setCopied] = useState(false);
  const { share, site } = siteConfig;

  const shareUrl = typeof window !== 'undefined' ? window.location.origin : site.url;
  const shareText = `Check out this cute birthday surprise for ${site.recipientName}! 🌻`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
    window.open(url, '_blank');
  };

  const shareToInstagram = () => {
    alert('Copy the link and share it in your Instagram story or bio! 💛');
    copyToClipboard();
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
        <div className="max-w-2xl w-full space-y-8">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-script handwritten text-charcoal mb-4">
              {share.title}
            </h1>
            <p className="text-charcoal-light">{share.description}</p>
          </motion.div>

          {/* Share card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-white rounded-pookie-lg shadow-pookie-lg p-8 space-y-6"
          >
            {/* URL display */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-charcoal-light">
                Share Link
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={shareUrl}
                  readOnly
                  className="flex-1 px-4 py-3 bg-cream rounded-pookie border-2 border-transparent focus:border-blush outline-none text-charcoal"
                />
                <motion.button
                  onClick={copyToClipboard}
                  className="btn-pill bg-sunflower text-charcoal hover:bg-sunflower-dark"
                  whileTap={{ scale: 0.95 }}
                >
                  {copied ? <FaCheck /> : <FaCopy />}
                  <span className="hidden md:inline">
                    {copied ? 'Copied!' : 'Copy'}
                  </span>
                </motion.button>
              </div>
            </div>

            {/* Social share buttons */}
            {share.enableSocialShare && (
              <div className="space-y-3">
                <p className="text-sm font-semibold text-charcoal-light">
                  Share on Social Media
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <motion.button
                    onClick={shareToWhatsApp}
                    className="btn-pill bg-mint text-charcoal hover:bg-mint-dark justify-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaWhatsapp className="text-xl" />
                    <span>Share on WhatsApp</span>
                  </motion.button>

                  <motion.button
                    onClick={shareToInstagram}
                    className="btn-pill bg-blush text-charcoal hover:bg-blush-dark justify-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <SiInstagram className="text-xl" />
                    <span>Share on Instagram</span>
                  </motion.button>
                </div>
              </div>
            )}

            {/* Share preview */}
            <div className="pt-6 border-t border-blush/20">
              <p className="text-xs text-charcoal-light mb-3">Preview</p>
              <div className="bg-cream rounded-pookie p-4 space-y-2">
                <p className="font-semibold text-charcoal">{site.title}</p>
                <p className="text-sm text-charcoal-light">
                  {site.description}
                </p>
                <p className="text-xs text-charcoal-light truncate">
                  {shareUrl}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Thank you message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-center"
          >
            <p className="text-lg handwritten text-charcoal-light">
              Thanks for helping celebrate {site.recipientName}! 💛
            </p>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
