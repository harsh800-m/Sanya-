'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaArrowLeft, FaTimes } from 'react-icons/fa';
import siteConfig from '@/../config/site.json';

// Sample gallery images - replace with actual photos
const sampleImages = [
  { id: 1, src: '/media/moment-1.jpg', caption: 'That time we laughed until we cried' },
  { id: 2, src: '/media/moment-2.jpg', caption: 'Late night study sessions' },
  { id: 3, src: '/media/moment-3.jpg', caption: 'The best coffee shop adventures' },
  { id: 4, src: '/media/moment-4.jpg', caption: 'Your legendary dance moves' },
  { id: 5, src: '/media/moment-5.jpg', caption: 'Beach day memories' },
  { id: 6, src: '/media/moment-6.jpg', caption: 'Being absolutely ridiculous' },
];

export default function MomentsPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { moments } = siteConfig;

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % sampleImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + sampleImages.length) % sampleImages.length);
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

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-script handwritten text-charcoal mb-4">
          {moments.title}
        </h1>
        <p className="text-charcoal-light">{moments.subtitle}</p>
      </motion.div>

      {/* Gallery grid */}
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sampleImages.map((image, index) => (
            <GalleryItem
              key={image.id}
              image={image}
              index={index}
              onClick={() => openLightbox(index)}
            />
          ))}
        </div>
      </div>

      {/* Next page hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="text-center mt-12"
      >
        <Link
          href="/petals"
          className="btn-pill bg-sunflower text-charcoal hover:bg-sunflower-dark inline-flex items-center gap-2"
        >
          <span>Pick Sunflower Petals</span>
          <span>→</span>
        </Link>
      </motion.div>

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          image={sampleImages[currentImageIndex]}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
          currentIndex={currentImageIndex}
          total={sampleImages.length}
        />
      )}
    </main>
  );
}

interface GalleryItemProps {
  image: { id: number; src: string; caption: string };
  index: number;
  onClick: () => void;
}

function GalleryItem({ image, index, onClick }: GalleryItemProps) {
  const rotations = [-2, 1, -1, 2, -1, 1];
  const rotation = rotations[index % rotations.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.05, rotate: 0 }}
      className="cursor-pointer"
      onClick={onClick}
    >
      <div
        className="polaroid"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <div className="relative w-full aspect-square bg-gray-100">
          <Image
            src={image.src}
            alt={image.caption}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23FFF1C6" width="400" height="400"/%3E%3Ctext fill="%232C2C2C" font-family="Arial" font-size="24" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3E📸%3C/text%3E%3C/svg%3E';
            }}
          />
        </div>
        <p className="text-center text-sm mt-3 handwritten text-charcoal-light px-2">
          {image.caption}
        </p>
      </div>
    </motion.div>
  );
}

interface LightboxProps {
  image: { src: string; caption: string };
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  currentIndex: number;
  total: number;
}

function Lightbox({ image, onClose, onNext, onPrev, currentIndex, total }: LightboxProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-3xl hover:text-blush transition-colors z-10"
        aria-label="Close lightbox"
      >
        <FaTimes />
      </button>

      {/* Navigation */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-4 text-white text-4xl hover:text-sunflower transition-colors z-10"
        aria-label="Previous image"
      >
        ‹
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 text-white text-4xl hover:text-sunflower transition-colors z-10"
        aria-label="Next image"
      >
        ›
      </button>

      {/* Image */}
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="polaroid max-w-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-[60vh]">
          <Image
            src={image.src}
            alt={image.caption}
            fill
            className="object-contain"
            sizes="90vw"
          />
        </div>
        <p className="text-center text-base mt-4 handwritten text-charcoal-light">
          {image.caption}
        </p>
      </motion.div>

      {/* Counter */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
        {currentIndex + 1} / {total}
      </div>
    </motion.div>
  );
}
