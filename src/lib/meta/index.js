/**
 * Meta Tracking Module - Index Exports
 * Central export point for all Meta (Facebook) tracking utilities
 * 
 * For AEM + CAPI Best-in-Class Setup:
 * - Pixel (client-side) ✓
 * - CAPI (server-side) ✓
 * - AEM configured ✓
 * - Event deduplication enabled ✓
 * 
 * @version 1.0.0
 */

// Core Pixel functions
export {
    generateEventId,
    getBrowserUserData,
    getExternalId,
    getPixelConfig,
    hashUserData,
    initMetaPixel,
    isPixelInitialized,
    sendServerEvent,
    setExternalId,
    // E-commerce tracking
    trackAddPaymentInfo,
    trackAddToCart,
    trackCompleteRegistration,
    trackContact,
    // Combined tracking (Pixel + CAPI)
    trackEvent,
    trackInitiateCheckout,
    trackLead,
    trackPageView,
    // Direct Pixel tracking
    trackPixelEvent,
    trackPurchase,
    trackSearch,
    trackViewContent
} from './MetaPixel';

// React Provider and hooks
export {
    MetaConsentBanner,
    MetaProvider,
    useMeta
} from './MetaProvider';

// Custom hooks for specific tracking needs
export {
    useTrackAddToCart,
    useTrackCheckout,
    useTrackCustomEvent,
    useTrackForms,
    useTrackScrollDepth,
    useTrackSearch,
    useTrackTimeOnPage,
    useTrackViewContent
} from './useMetaEvents';
