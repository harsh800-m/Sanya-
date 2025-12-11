'use client';

import { motion } from 'framer-motion';

interface SunflowerProps {
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function Sunflower({
  size = 'medium',
  animated = true,
  onClick,
  className = '',
}: SunflowerProps) {
  const sizeMap = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24',
    large: 'w-32 h-32 md:w-40 md:h-40',
  };

  const petals = 12;
  const petalAngles = Array.from({ length: petals }, (_, i) => (360 / petals) * i);

  return (
    <motion.div
      className={`relative ${sizeMap[size]} ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
      animate={animated ? { rotate: [0, 2, -2, 0] } : {}}
      transition={
        animated
          ? {
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }
          : {}
      }
      whileHover={onClick ? { scale: 1.1 } : {}}
      whileTap={onClick ? { scale: 0.95 } : {}}
    >
      {/* Center circle */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-1/3 h-1/3 bg-gradient-to-br from-yellow-800 to-yellow-900 rounded-full shadow-lg"
          animate={
            animated
              ? {
                  scale: [1, 1.05, 1],
                }
              : {}
          }
          transition={
            animated
              ? {
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : {}
          }
        >
          {/* Seeds texture */}
          <div className="w-full h-full rounded-full">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-yellow-950 rounded-full"
                style={{
                  top: `${Math.random() * 80 + 10}%`,
                  left: `${Math.random() * 80 + 10}%`,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Petals */}
      {petalAngles.map((angle, index) => (
        <motion.div
          key={index}
          className="absolute inset-0 flex items-center justify-center"
          style={{ transform: `rotate(${angle}deg)` }}
          initial={animated ? { scale: 0, opacity: 0 } : {}}
          animate={animated ? { scale: 1, opacity: 1 } : {}}
          transition={
            animated
              ? {
                  delay: index * 0.05,
                  duration: 0.5,
                  ease: 'backOut',
                }
              : {}
          }
        >
          <div
            className="w-1/4 h-2/5 bg-gradient-to-br from-sunflower to-sunflower-dark rounded-full shadow-md"
            style={{
              transformOrigin: 'center',
              transform: 'translateY(-70%)',
              clipPath: 'ellipse(50% 80% at 50% 100%)',
            }}
          />
        </motion.div>
      ))}

      {/* Hand-drawn outline effect */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="50"
          cy="50"
          r="48"
          stroke="#2C2C2C"
          strokeWidth="0.5"
          opacity="0.2"
          strokeDasharray="2 2"
        />
      </svg>
    </motion.div>
  );
}
