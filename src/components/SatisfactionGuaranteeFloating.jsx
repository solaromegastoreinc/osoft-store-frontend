import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * SatisfactionGuaranteeFloating Component
 * Renders a floating guarantee message in blue and white.
 * Displayed strictly on Homepage, Checkout pages, Payment page, and Thank You page.
 */
export default function SatisfactionGuaranteeFloating() {
  const location = useLocation();
  const [isDismissed, setIsDismissed] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  // Define allowed routes: homepage, checkout pages, payment pages, thank you page
  const currentPath = location.pathname.toLowerCase().replace(/\/$/, '') || '/';
  const allowedRoutes = ['/', '/checkout', '/cart', '/payment', '/thank-you'];

  const shouldDisplay = allowedRoutes.includes(currentPath);

  if (!shouldDisplay || isDismissed) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 sm:left-6 z-40 max-w-[calc(100vw-2rem)] sm:max-w-md md:max-w-lg pointer-events-auto font-sans">
      <AnimatePresence>
        {isMinimized ? (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setIsMinimized(false)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-full shadow-2xl border border-blue-400/40 flex items-center gap-2 text-xs sm:text-sm font-semibold transition-all duration-200"
            title="Click to expand satisfaction guarantee"
          >
            <svg className="w-4 h-4 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>Satisfaction Guaranteed (2-Yr Warranty)</span>
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white rounded-2xl shadow-2xl p-4 sm:p-5 border border-blue-400/40 backdrop-blur-md relative"
          >
            <div className="flex items-start gap-3">
              {/* Guarantee Shield Icon */}
              <div className="flex-shrink-0 bg-white/20 p-2 rounded-xl text-white mt-0.5 shadow-inner">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>

              {/* Message Description */}
              <div className="flex-1 pr-6">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="bg-white/20 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                    Buyer Protection
                  </span>
                </div>
                <p className="text-white text-xs sm:text-sm font-medium leading-snug">
                  Your satisfaction is guaranteed. Benefit from a complete 2 year warranty, free 1 to 1 replacement, or recieve a full refund if you are not completely satisfied...
                </p>
              </div>

              {/* Action buttons (Minimize & Close) */}
              <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsMinimized(true)}
                  className="text-white/80 hover:text-white p-1 rounded-md hover:bg-white/20 transition-colors"
                  aria-label="Minimize guarantee message"
                  title="Minimize"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M18 12H6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setIsDismissed(true)}
                  className="text-white/80 hover:text-white p-1 rounded-md hover:bg-white/20 transition-colors"
                  aria-label="Close guarantee message"
                  title="Dismiss"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
