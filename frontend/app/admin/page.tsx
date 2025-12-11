'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { FaHome, FaImages, FaEdit, FaEye, FaUpload } from 'react-icons/fa';

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple mock authentication (replace with real auth in production)
    if (email === 'admin@example.com' && password === 'admin123') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid credentials. Try admin@example.com / admin123');
    }
  };

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen p-6 flex items-center justify-center bg-cream">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-md w-full"
        >
          <div className="bg-white rounded-pookie-lg shadow-pookie-lg p-8">
            <h1 className="text-3xl font-script handwritten text-charcoal mb-2 text-center">
              Admin Dashboard
            </h1>
            <p className="text-sm text-charcoal-light text-center mb-8">
              Log in to manage content
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-cream rounded-pookie border-2 border-transparent focus:border-blush outline-none"
                  placeholder="admin@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-cream rounded-pookie border-2 border-transparent focus:border-blush outline-none"
                  placeholder="••••••••"
                  required
                />
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-red-600 bg-red-50 p-3 rounded-pookie"
                >
                  {error}
                </motion.p>
              )}

              <button
                type="submit"
                className="w-full btn-pill bg-sunflower text-charcoal hover:bg-sunflower-dark justify-center"
              >
                Log In
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link href="/" className="text-sm text-charcoal-light hover:text-charcoal">
                ← Back to Home
              </Link>
            </div>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-script handwritten text-charcoal">
              Admin Dashboard
            </h1>
            <Link href="/" className="btn-pill bg-mint text-charcoal hover:bg-mint-dark">
              <FaHome />
              <span>View Site</span>
            </Link>
          </div>
        </motion.div>

        {/* Dashboard cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AdminCard
            icon={<FaUpload />}
            title="Media Manager"
            description="Upload images and video"
            href="/admin/media"
            color="sunflower"
            delay={0.1}
          />
          <AdminCard
            icon={<FaEdit />}
            title="Content Editor"
            description="Edit page content and messages"
            href="/admin/content"
            color="blush"
            delay={0.2}
          />
          <AdminCard
            icon={<FaImages />}
            title="Gallery"
            description="Manage photo gallery"
            href="/admin/gallery"
            color="mint"
            delay={0.3}
          />
          <AdminCard
            icon={<FaEye />}
            title="Preview"
            description="Preview changes before publishing"
            href="/"
            color="sunflower"
            delay={0.4}
          />
        </div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 bg-white rounded-pookie-lg shadow-pookie p-8"
        >
          <h2 className="text-xl font-semibold text-charcoal mb-4">
            Quick Instructions
          </h2>
          <div className="space-y-3 text-charcoal-light">
            <p>• Upload your final video to <code className="bg-cream px-2 py-1 rounded">public/media/video.mp4</code></p>
            <p>• Add gallery photos to the Media Manager</p>
            <p>• Edit wishes and petal messages in Content Editor</p>
            <p>• Preview changes before publishing to ensure everything looks perfect</p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

interface AdminCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  color: 'sunflower' | 'blush' | 'mint';
  delay: number;
}

function AdminCard({ icon, title, description, href, color, delay }: AdminCardProps) {
  const colorClasses = {
    sunflower: 'bg-sunflower hover:bg-sunflower-dark',
    blush: 'bg-blush hover:bg-blush-dark',
    mint: 'bg-mint hover:bg-mint-dark',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link
        href={href}
        className={`block p-6 rounded-pookie-lg ${colorClasses[color]} shadow-pookie hover:shadow-pookie-lg transition-all duration-300`}
      >
        <div className="text-3xl text-charcoal mb-3">{icon}</div>
        <h3 className="text-xl font-semibold text-charcoal mb-2">{title}</h3>
        <p className="text-charcoal-light text-sm">{description}</p>
      </Link>
    </motion.div>
  );
}
