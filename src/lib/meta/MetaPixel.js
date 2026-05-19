/**
 * Meta (Facebook) Pixel Implementation
 * Enterprise-Grade Client-Side Tracking with AEM + CAPI Support
 * 
 * Features:
 * - Facebook Pixel initialization
 * - Standard e-commerce events
 * - Event deduplication with event_id
 * - AEM-compliant event structure
 * - Privacy-first approach
 * 
 * @version 1.0.0
 * @see https://developers.facebook.com/docs/meta-pixel
 */

// Configuration - Should be moved to environment variables
const META_PIXEL_CONFIG = {
  pixelId: import.meta.env.VITE_META_PIXEL_ID || '',
  debug: import.meta.env.DEV || false,
  autoConfig: true,
  testEventCode: import.meta.env.VITE_META_TEST_EVENT_CODE || null, // For testing in Events Manager
};

// API Base for server-side CAPI calls
const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

/**
 * Generate a unique event ID for deduplication between Pixel and CAPI
 * Uses crypto.randomUUID when available, falls back to timestamp-based generation
 * @returns {string} Unique event identifier
 */
export function generateEventId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for older browsers
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

/**
 * Hash user data for privacy-compliant tracking
 * Uses SHA-256 hashing for PII fields
 * @param {string} data - Data to hash
 * @returns {Promise<string>} SHA-256 hash of the data
 */
export async function hashUserData(data) {
  if (!data) return null;

  const normalizedData = String(data).toLowerCase().trim();

  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoder = new TextEncoder();
    const dataBuffer = encoder.encode(normalizedData);
    const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  // Return normalized but unhashed if crypto not available
  console.warn('[Meta Pixel] crypto.subtle not available for hashing');
  return null;
}

/**
 * Get stored external ID (your internal user ID) from localStorage
 * Set this after login via setExternalId() to improve CAPI match quality
 * @returns {string|null} Stored external user ID
 */
export function getExternalId() {
  try {
    return localStorage.getItem('meta_external_id') || null;
  } catch {
    return null;
  }
}

/**
 * Store user's internal ID for CAPI match quality improvement
 * Call this after a successful login or registration
 * @param {string} userId - Your system's user ID (e.g., MongoDB _id)
 */
export function setExternalId(userId) {
  try {
    if (userId) {
      localStorage.setItem('meta_external_id', String(userId));
    }
  } catch {
    // localStorage not available
  }
}

/**
 * Get browser-extracted user data for enhanced matching
 * Includes fbc, fbp, fb_login_id and external_id for CAPI user_data
 * - fbc:         Facebook click ID (from _fbc cookie)
 * - fbp:         Facebook browser ID (from _fbp cookie)
 * - fb_login_id: Facebook Login user ID (from _fb_login_id cookie, if FB Login is used)
 * - external_id: Your internal user ID (stored via setExternalId() after login)
 * @returns {Object} Browser-extracted user parameters
 */
export function getBrowserUserData() {
  return {
    client_user_agent: navigator.userAgent,
    fbc: getCookie('_fbc') || null,          // Click ID cookie
    fbp: getCookie('_fbp') || null,          // Browser ID cookie
    fb_login_id: getCookie('_fb_login_id') || null, // Facebook Login ID (if available)
    external_id: getExternalId(),            // Internal user ID for match quality
  };
}

/**
 * Get cookie value by name
 * @param {string} name - Cookie name
 * @returns {string|null} Cookie value or null
 */
function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
}

/**
 * Initialize Facebook Pixel
 * Called once when the app loads
 */
export function initMetaPixel() {
  if (!META_PIXEL_CONFIG.pixelId) {
    console.warn('[Meta Pixel] No Pixel ID configured. Set VITE_META_PIXEL_ID environment variable.');
    return false;
  }

  // Prevent double initialization
  if (window.fbq) {
    console.log('[Meta Pixel] Already initialized');
    return true;
  }

  // Facebook Pixel base code
  (function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  // Initialize with Pixel ID and automatic advanced matching
  window.fbq('init', META_PIXEL_CONFIG.pixelId, {}, {
    autoConfig: META_PIXEL_CONFIG.autoConfig,
    debug: META_PIXEL_CONFIG.debug,
  });

  // Track PageView on init
  window.fbq('track', 'PageView');

  if (META_PIXEL_CONFIG.debug) {
    console.log('[Meta Pixel] Initialized with ID:', META_PIXEL_CONFIG.pixelId);
  }

  return true;
}

/**
 * Track an event via the client-side Pixel
 * @param {string} eventName - Standard or custom event name
 * @param {Object} eventData - Event parameters
 * @param {string} eventId - Unique event ID for deduplication
 */
export function trackPixelEvent(eventName, eventData = {}, eventId = null) {
  if (!window.fbq) {
    console.warn('[Meta Pixel] Pixel not initialized. Call initMetaPixel() first.');
    return;
  }

  const eventID = eventId || generateEventId();

  // Add event ID for deduplication with CAPI
  const enhancedData = {
    ...eventData,
    eventID,
  };

  // Standard events use 'track', custom events use 'trackCustom'
  const standardEvents = [
    'PageView', 'ViewContent', 'Search', 'AddToCart', 'AddToWishlist',
    'InitiateCheckout', 'AddPaymentInfo', 'Purchase', 'Lead',
    'CompleteRegistration', 'Subscribe', 'Contact', 'CustomizeProduct',
    'Donate', 'FindLocation', 'Schedule', 'StartTrial', 'SubmitApplication'
  ];

  if (standardEvents.includes(eventName)) {
    window.fbq('track', eventName, enhancedData, { eventID });
  } else {
    window.fbq('trackCustom', eventName, enhancedData, { eventID });
  }

  if (META_PIXEL_CONFIG.debug) {
    console.log(`[Meta Pixel] Tracked: ${eventName}`, enhancedData);
  }

  return eventID;
}

/**
 * Send event to Conversions API (server-side)
 * This should be called alongside trackPixelEvent for redundancy
 * @param {string} eventName - Event name
 * @param {Object} eventData - Event parameters
 * @param {string} eventId - Same event ID used for Pixel
 * @param {Object} userData - User data for matching
 */
export async function sendServerEvent(eventName, eventData = {}, eventId, userData = {}) {
  try {
    const browserData = getBrowserUserData();

    const payload = {
      event_name: eventName,
      event_id: eventId,
      event_time: Math.floor(Date.now() / 1000),
      event_source_url: window.location.href,
      action_source: 'website',
      user_data: {
        ...browserData,
        ...userData,
      },
      custom_data: eventData,
    };

    // Add test event code if in development/testing
    if (META_PIXEL_CONFIG.testEventCode) {
      payload.test_event_code = META_PIXEL_CONFIG.testEventCode;
    }

    const response = await fetch(`${API_BASE}/meta/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`CAPI request failed: ${response.status}`);
    }

    const result = await response.json();

    if (META_PIXEL_CONFIG.debug) {
      console.log(`[Meta CAPI] Server event sent: ${eventName}`, result);
    }

    return result;
  } catch (error) {
    console.error('[Meta CAPI] Error sending server event:', error);
    // Don't throw - CAPI should fail silently while Pixel continues
    return null;
  }
}

/**
 * Track event with both Pixel (client) and CAPI (server) for redundancy
 * This is the recommended approach for best-in-class tracking
 * @param {string} eventName - Event name
 * @param {Object} eventData - Event parameters
 * @param {Object} userData - Optional user data for enhanced matching
 */
export async function trackEvent(eventName, eventData = {}, userData = {}) {
  const eventId = generateEventId();

  // Send to Pixel (client-side) - immediate
  trackPixelEvent(eventName, eventData, eventId);

  // Send to CAPI (server-side) - async, for redundancy
  sendServerEvent(eventName, eventData, eventId, userData);

  return eventId;
}

// ============================================
// Standard E-Commerce Event Helpers
// ============================================

/**
 * Track page view - called automatically on navigation
 */
export function trackPageView() {
  return trackEvent('PageView');
}

/**
 * Track content view (product page)
 * @param {Object} product - Product data
 */
export async function trackViewContent(product) {
  const eventData = {
    content_type: 'product',
    content_ids: [product.id],
    content_name: product.name,
    content_category: product.category,
    value: parseFloat(product.price) || 0,
    currency: product.currency || 'USD',
  };

  return trackEvent('ViewContent', eventData);
}

/**
 * Track add to cart
 * @param {Object} product - Product data
 * @param {number} quantity - Quantity added
 */
export async function trackAddToCart(product, quantity = 1) {
  const eventData = {
    content_type: 'product',
    content_ids: [product.id],
    content_name: product.name,
    value: parseFloat(product.price) * quantity || 0,
    currency: product.currency || 'USD',
    contents: [{
      id: product.id,
      quantity,
      item_price: parseFloat(product.price) || 0,
    }],
  };

  return trackEvent('AddToCart', eventData);
}

/**
 * Track checkout initiation
 * @param {Array} cartItems - Array of cart items
 * @param {number} totalValue - Cart total value
 */
export async function trackInitiateCheckout(cartItems, totalValue) {
  const contentIds = cartItems.map(item => item.productId || item.id);
  const contents = cartItems.map(item => ({
    id: item.productId || item.id,
    quantity: item.quantity || 1,
  }));

  const eventData = {
    content_type: 'product',
    content_ids: contentIds,
    contents,
    num_items: cartItems.length,
    value: parseFloat(totalValue) || 0,
    currency: 'USD',
  };

  return trackEvent('InitiateCheckout', eventData);
}

/**
 * Track payment info added
 * @param {number} totalValue - Order value
 */
export async function trackAddPaymentInfo(totalValue) {
  const eventData = {
    value: parseFloat(totalValue) || 0,
    currency: 'USD',
  };

  return trackEvent('AddPaymentInfo', eventData);
}

/**
 * Track purchase completion
 * @param {Object} order - Order details
 * @param {Array} items - Purchased items
 */
export async function trackPurchase(order, items) {
  const contentIds = items.map(item => item.productId || item.id);
  const contents = items.map(item => ({
    id: item.productId || item.id,
    quantity: item.quantity || 1,
    item_price: item.price || 0,
  }));

  const eventData = {
    content_type: 'product',
    content_ids: contentIds,
    contents,
    value: parseFloat(order.totalAmount || order.amount) || 0,
    currency: order.currency || 'USD',
    order_id: order.orderId || order.id,
    num_items: items.length,
  };

  // For purchase, pass plaintext user data directly to the backend.
  // The backend's CAPI utility will automatically SHA-256 hash it exactly once before sending to Meta.
  const userData = {};
  if (order.email) {
    userData.email = order.email;
  }
  if (order.firstName) {
    userData.firstName = order.firstName;
  }
  if (order.lastName) {
    userData.lastName = order.lastName;
  }
  if (order.phone) {
    userData.phone = order.phone;
  }

  return trackEvent('Purchase', eventData, userData);
}

/**
 * Track search
 * @param {string} searchQuery - Search term
 */
export async function trackSearch(searchQuery) {
  const eventData = {
    search_string: searchQuery,
  };

  return trackEvent('Search', eventData);
}

/**
 * Track lead generation (e.g., newsletter signup)
 * @param {Object} leadData - Lead information
 */
export async function trackLead(leadData = {}) {
  return trackEvent('Lead', leadData);
}

/**
 * Track registration completion
 * @param {Object} registrationData - Registration info
 */
export async function trackCompleteRegistration(registrationData = {}) {
  const eventData = {
    status: 'success',
    ...registrationData,
  };

  return trackEvent('CompleteRegistration', eventData);
}

/**
 * Track contact form submission
 */
export async function trackContact() {
  return trackEvent('Contact');
}

// Export configuration for external access
export const getPixelConfig = () => ({ ...META_PIXEL_CONFIG });
export const isPixelInitialized = () => !!window.fbq;
