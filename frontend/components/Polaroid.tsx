'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

interface PolaroidProps {
  src: string;
  alt: string;
  caption?: string;
  rotation?: number;
  className?: string;
}

export default function Polaroid({
  src,
  alt,
  caption,
  rotation = 0,
  className = '',
}: PolaroidProps) {
  return (
    <motion.div
      className={`polaroid inline-block ${className}`}
      style={{ rotate: rotation }}
      whileHover={{ scale: 1.05, rotate: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative w-48 h-56 md:w-56 md:h-64 bg-white rounded-sm overflow-hidden">
        <div className="relative w-full h-[80%]">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 192px, 224px"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = '/media/placeholder.jpg';
            }}
          />
        </div>
        {caption && (
          <div className="absolute bottom-2 left-0 right-0 text-center px-4">
            <p className="text-sm handwritten text-charcoal-light">{caption}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
