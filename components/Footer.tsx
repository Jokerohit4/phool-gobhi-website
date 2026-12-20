'use client';

import { WHATSAPP_URL, WHATSAPP_DISPLAY } from '@/lib/contact';
import { brandInstagram, brandLinkedIn, brandTagline } from '@/lib/brand';
import Link from 'next/link';
import PhoolGobhiLogo from './PhoolGobhiLogo';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const,
    },
  },
};

export default function Footer() {
  return (
    <footer className="site-footer bg-cream-50 dark:bg-gray-950 text-gray-600 dark:text-gray-400 mt-16 transition-colors overflow-hidden relative border-t border-cream-200 dark:border-gray-800">
      {/* Animated background */}
      <div className="absolute top-0 right-1/2 w-96 h-96 bg-emerald-200/40 dark:bg-emerald-900/20 rounded-full filter blur-3xl opacity-40 dark:opacity-20 -z-10"></div>

      <div className="container-custom py-16 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <motion.div
              whileHover={{ y: -4 }}
              className="flex items-center gap-2 mb-4 w-fit"
            >
              <PhoolGobhiLogo />
              <span className="font-display text-3xl text-emerald-600 dark:text-emerald-400">
                Phool Gobhi
              </span>
            </motion.div>
            <p className="text-sm leading-relaxed font-medium text-gray-600 dark:text-gray-500">
              {brandTagline}
            </p>
          </motion.div>

          {/* Product */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-4 text-lg">Product</h4>
            <ul className="space-y-3 text-sm">
              {[
                { href: '/gyms', label: 'Find Gyms' },
                { href: '/how-it-works', label: 'How It Works' },
                { href: '/pricing', label: 'Plans & Prices' },
                { href: '/about', label: 'About Phool Gobhi' },
                { href: '/policies/cancellation', label: 'Cancellation Policy' },
                { href: '/policies/terms', label: 'Terms of Service' },
                { href: '/policies/privacy', label: 'Privacy Policy' },
                { href: '/policies/delete-account', label: 'Delete Account' },
              ].map((link) => (
                <motion.li
                  key={link.href}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Link
                    href={link.href}
                    className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors font-medium"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-4 text-lg">Company</h4>
            <ul className="space-y-3 text-sm">
              {[
                { href: '/blog', label: 'Blog' },
                { href: '/team', label: 'Team' },
                { href: '/testimonials', label: 'Reviews' },
                { href: '/careers', label: 'Careers' },
                { href: '/partnerships', label: 'Partnerships' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <motion.li
                  key={link.href}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Link
                    href={link.href}
                    className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors font-medium"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-4 text-lg">Connect</h4>
            <ul className="space-y-3 text-sm">
              <li><a href={brandLinkedIn} className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors font-medium">LinkedIn</a></li>
              <li><a href={brandInstagram} className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors font-medium">Instagram</a></li>
              <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 300 }}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors font-medium"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </motion.li>
              <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 300 }}>
                <a
                  href="mailto:hello@phoolgobhi.com"
                  className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors font-medium"
                >
                  Email: hello@phoolgobhi.com
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-300 dark:border-gray-800 pt-8 origin-left"
        >
          <p className="text-center text-sm font-medium text-gray-500 dark:text-gray-600">
            © 2026 Brassikore Technologies Private Limited, operating as Phool Gobhi.
          </p>
          <p className="text-center text-sm font-medium text-gray-500 dark:text-gray-600 mt-1">
            No shame. All rights reserved, even the florets.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
