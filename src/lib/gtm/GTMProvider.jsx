/**
 * Google Tag Manager React Context Provider
 * Enterprise-Grade Implementation for React Applications
 * 
 * Features:
 * - Automatic GTM dataLayer initialization
 * - E-commerce event tracking (GA4 Enhanced E-commerce)
 * - Privacy consent management
 * - React hooks for easy tracking
 * 
 * @version 1.0.0
 */

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

// Create the GTM Context
const GTMContext = createContext(null);

/**
 * GTM Provider Component
 * Wrap your app with this to enable GTM tracking
 */
export function GTMProvider({ children, autoTrackPageViews = true, respectDoNotTrack = true }) {
    const [isInitialized, setIsInitialized] = useState(false);
    const [consentGiven, setConsentGiven] = useState(false);
    const location = useLocation();
    const previousPath = useRef('');

    /**
     * Check for Do Not Track setting
     */
    const shouldTrack = useCallback(() => {
        if (respectDoNotTrack && navigator.doNotTrack === '1') {
            return false;
        }
        return consentGiven || !respectDoNotTrack;
    }, [consentGiven, respectDoNotTrack]);

    /**
     * Initialize dataLayer on mount
     */
    useEffect(() => {
        // Initialize dataLayer if it doesn't exist
        if (typeof window !== 'undefined' && !window.dataLayer) {
            window.dataLayer = [];
        }

        // Check for existing consent in localStorage
        const storedConsent = localStorage.getItem('gtm_tracking_consent');
        if (storedConsent === 'true') {
            setConsentGiven(true);
        }

        // Initialize if DNT is not respected or consent is given
        if (!respectDoNotTrack || storedConsent === 'true') {
            setIsInitialized(true);
        }
    }, [respectDoNotTrack]);

    /**
     * Grant tracking consent
     */
    const grantConsent = useCallback(() => {
        setConsentGiven(true);
        localStorage.setItem('gtm_tracking_consent', 'true');

        if (!isInitialized) {
            setIsInitialized(true);
        }

        // Push consent update to dataLayer
        if (typeof window !== 'undefined' && window.dataLayer) {
            window.dataLayer.push({
                event: 'consent_update',
                analytics_storage: 'granted',
                ad_storage: 'granted',
            });
        }
    }, [isInitialized]);

    /**
     * Revoke tracking consent
     */
    const revokeConsent = useCallback(() => {
        setConsentGiven(false);
        localStorage.setItem('gtm_tracking_consent', 'false');

        // Push consent update to dataLayer
        if (typeof window !== 'undefined' && window.dataLayer) {
            window.dataLayer.push({
                event: 'consent_update',
                analytics_storage: 'denied',
                ad_storage: 'denied',
            });
        }
    }, []);

    /**
     * Track page views on route changes
     */
    useEffect(() => {
        if (!autoTrackPageViews || !shouldTrack() || !isInitialized) {
            return;
        }

        // Only track if path actually changed
        if (location.pathname !== previousPath.current) {
            previousPath.current = location.pathname;
            
            if (typeof window !== 'undefined' && window.dataLayer) {
                window.dataLayer.push({
                    event: 'page_view',
                    page_path: location.pathname,
                    page_title: document.title,
                    page_location: window.location.href,
                });
            }
        }
    }, [location.pathname, autoTrackPageViews, shouldTrack, isInitialized]);

    /**
     * Generic event tracking
     */
    const trackEvent = useCallback((eventName, eventData = {}) => {
        if (!shouldTrack() || !isInitialized) {
            console.log('[GTM Provider] Tracking blocked - no consent or not initialized');
            return;
        }

        if (typeof window !== 'undefined' && window.dataLayer) {
            window.dataLayer.push({
                event: eventName,
                ...eventData,
            });
        }
    }, [shouldTrack, isInitialized]);

    /**
     * E-commerce event: view_item
     */
    const trackViewItem = useCallback((item) => {
        if (!shouldTrack() || !isInitialized) return;

        if (typeof window !== 'undefined' && window.dataLayer) {
            window.dataLayer.push({
                event: 'view_item',
                ecommerce: {
                    currency: 'USD',
                    value: item.price,
                    items: [{
                        item_id: item.id,
                        item_name: item.name,
                        item_category: item.category || 'E-books',
                        price: item.price,
                        quantity: 1,
                    }],
                },
            });
        }
    }, [shouldTrack, isInitialized]);

    /**
     * E-commerce event: add_to_cart
     */
    const trackAddToCart = useCallback((item, quantity = 1) => {
        if (!shouldTrack() || !isInitialized) return;

        if (typeof window !== 'undefined' && window.dataLayer) {
            window.dataLayer.push({
                event: 'add_to_cart',
                ecommerce: {
                    currency: 'USD',
                    value: item.price * quantity,
                    items: [{
                        item_id: item.id,
                        item_name: item.name,
                        item_category: item.category || 'E-books',
                        price: item.price,
                        quantity: quantity,
                    }],
                },
            });
        }
    }, [shouldTrack, isInitialized]);

    /**
     * E-commerce event: remove_from_cart
     */
    const trackRemoveFromCart = useCallback((item, quantity = 1) => {
        if (!shouldTrack() || !isInitialized) return;

        if (typeof window !== 'undefined' && window.dataLayer) {
            window.dataLayer.push({
                event: 'remove_from_cart',
                ecommerce: {
                    currency: 'USD',
                    value: item.price * quantity,
                    items: [{
                        item_id: item.id,
                        item_name: item.name,
                        item_category: item.category || 'E-books',
                        price: item.price,
                        quantity: quantity,
                    }],
                },
            });
        }
    }, [shouldTrack, isInitialized]);

    /**
     * E-commerce event: begin_checkout
     */
    const trackBeginCheckout = useCallback((items, totalValue) => {
        if (!shouldTrack() || !isInitialized) return;

        if (typeof window !== 'undefined' && window.dataLayer) {
            window.dataLayer.push({
                event: 'begin_checkout',
                ecommerce: {
                    currency: 'USD',
                    value: totalValue,
                    items: items.map(item => ({
                        item_id: item.id,
                        item_name: item.name || item.productName,
                        item_category: item.category || 'E-books',
                        price: item.price,
                        quantity: item.quantity,
                    })),
                },
            });
        }
    }, [shouldTrack, isInitialized]);

    /**
     * E-commerce event: add_payment_info
     */
    const trackAddPaymentInfo = useCallback((totalValue, paymentType = 'stripe') => {
        if (!shouldTrack() || !isInitialized) return;

        if (typeof window !== 'undefined' && window.dataLayer) {
            window.dataLayer.push({
                event: 'add_payment_info',
                ecommerce: {
                    currency: 'USD',
                    value: totalValue,
                    payment_type: paymentType,
                },
            });
        }
    }, [shouldTrack, isInitialized]);

    /**
     * E-commerce event: purchase
     */
    const trackPurchase = useCallback((order, items) => {
        if (!shouldTrack() || !isInitialized) return;

        if (typeof window !== 'undefined' && window.dataLayer) {
            window.dataLayer.push({
                event: 'purchase',
                ecommerce: {
                    transaction_id: order.orderId,
                    affiliation: 'Ebook Store',
                    value: order.totalAmount,
                    currency: 'USD',
                    tax: order.tax || 0,
                    shipping: order.shipping || 0,
                    items: items.map(item => ({
                        item_id: item.productId,
                        item_name: item.productName,
                        item_category: item.category || 'E-books',
                        price: item.price,
                        quantity: item.quantity,
                    })),
                },
            });
        }
    }, [shouldTrack, isInitialized]);

    /**
     * E-commerce event: search
     */
    const trackSearch = useCallback((searchQuery) => {
        if (!shouldTrack() || !isInitialized) return;

        if (typeof window !== 'undefined' && window.dataLayer) {
            window.dataLayer.push({
                event: 'search',
                search_term: searchQuery,
            });
        }
    }, [shouldTrack, isInitialized]);

    // Context value
    const contextValue = {
        // State
        isInitialized,
        consentGiven,

        // Consent management
        grantConsent,
        revokeConsent,

        // Generic tracking
        trackEvent,

        // E-commerce events
        trackViewItem,
        trackAddToCart,
        trackRemoveFromCart,
        trackBeginCheckout,
        trackAddPaymentInfo,
        trackPurchase,
        trackSearch,
    };

    return (
        <GTMContext.Provider value={contextValue}>
            {children}
        </GTMContext.Provider>
    );
}

/**
 * Hook to access GTM tracking functionality
 * @returns {Object} GTM tracking context
 */
export function useGTM() {
    const context = useContext(GTMContext);
    if (!context) {
        throw new Error('useGTM must be used within a GTMProvider');
    }
    return context;
}

/**
 * Cookie Consent Banner Component (Optional)
 * Displays a GDPR-compliant consent banner
 */
export function GTMConsentBanner({
    onAccept,
    onDecline,
    className = '',
    customStyles = {}
}) {
    const { consentGiven, grantConsent, revokeConsent } = useGTM();
    const [dismissed, setDismissed] = useState(false);

    // Check if banner was already dismissed
    useEffect(() => {
        const wasHandled = localStorage.getItem('gtm_tracking_consent') !== null;
        setDismissed(wasHandled);
    }, []);

    if (dismissed || consentGiven) {
        return null;
    }

    const handleAccept = () => {
        grantConsent();
        setDismissed(true);
        onAccept?.();
    };

    const handleDecline = () => {
        revokeConsent();
        setDismissed(true);
        onDecline?.();
    };

    return (
        <div
            className={`fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-sm text-white p-4 z-50 ${className}`}
            style={customStyles}
        >
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex-1">
                    <p className="text-sm">
                        We use cookies and tracking technologies to improve your experience,
                        analyze site traffic, and personalize content. By clicking "Accept",
                        you consent to our use of cookies.
                    </p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleDecline}
                        className="px-4 py-2 text-sm border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors"
                    >
                        Decline
                    </button>
                    <button
                        onClick={handleAccept}
                        className="px-4 py-2 text-sm bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );
}

export default GTMProvider;
