import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useCart from '../hooks/useCart';
import { useCheckout } from '../context/CheckoutContext';
import { useTrackCheckout } from '../lib/meta';
import { useGTM } from '../lib/gtm';

/**
 * FloatingCheckout Component
 * A floating checkout button that appears when items are in the cart
 * Shows cart total and allows quick access to checkout
 */
export default function FloatingCheckout() {
  const navigate = useNavigate();
  const { cart } = useCart();
  const { updateCheckoutData } = useCheckout();
  const { initiateCheckout } = useTrackCheckout();
  const { trackBeginCheckout } = useGTM();
  const [isVisible, setIsVisible] = useState(false);
  const [total, setTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);

  // Calculate cart total and item count
  useEffect(() => {
    const cartTotal = cart.reduce((sum, item) => {
      return sum + (Number(item.product?.price || 0) * item.quantity);
    }, 0);
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    setTotal(cartTotal);
    setItemCount(totalItems);
    
    // Show floating button only if there are items in cart
    setIsVisible(totalItems > 0);
  }, [cart]);

  const handleCheckout = () => {
    // Prepare cart items for checkout
    const cartItems = cart.map(item => ({
      id: item.product?._id,
      name: item.product?.name || 'Untitled',
      price: Number(item.product?.price || 0),
      quantity: item.quantity,
      category: 'E-books'
    }));

    // Update checkout context
    updateCheckoutData({
      items: cartItems.map(item => ({
        productId: item.id,
        quantity: item.quantity,
        productName: item.name,
        price: item.price
      }))
    });

    // Track checkout initiation with Meta
    initiateCheckout(cartItems, total);

    // Track begin_checkout with GTM
    trackBeginCheckout(cartItems, total);

    // Navigate to checkout
    navigate('/checkout');
  };

  // Don't render if no items in cart
  if (!isVisible) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
      >
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full shadow-2xl px-6 py-4 flex items-center gap-4 max-w-md mx-auto">
          {/* Cart Icon with Badge */}
          <div className="relative">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </div>

          {/* Cart Total */}
          <div className="flex-1">
            <p className="text-sm font-medium opacity-90">Cart Total</p>
            <p className="text-lg font-bold">${total.toFixed(2)}</p>
          </div>

          {/* Checkout Button */}
          <button
            onClick={handleCheckout}
            className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-blue-50 transition-colors duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
          >
            Checkout
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
