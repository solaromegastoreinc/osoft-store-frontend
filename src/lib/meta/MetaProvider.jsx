/**
 * Meta Pixel React Context Provider
 * Enterprise-Grade Implementation for React Applications
 * 
 * Features:
 * - Automatic Pixel initialization
 * - Route change tracking
 * - Privacy consent management
 * - React hooks for easy tracking
 * 
 * @version 1.0.0
 */

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
    generateEventId,
    getBrowserUserData,
    hashUserData,
    initMetaPixel,
    isPixelInitialized,
    sendServerEvent,
    trackAddPaymentInfo,
    trackAddToCart,
    trackCompleteRegistration,
    trackContact,
    trackEvent,
    trackInitiateCheckout,
    trackLead,
    trackPageView,
    trackPixelEvent,
    trackPurchase,
    trackSearch,
    trackViewContent
} from './MetaPixel';

// Create the Meta Context
const MetaContext = createContext(null);

/**
 * Meta Pixel Provider Component
 * Wrap your app with this to enable Meta tracking
 */
export function MetaProvider({ children, autoTrackPageViews = true, respectDoNotTrack = true }) {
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
     * Initialize Pixel on mount (if consent or DNT not respected)
     */
    useEffect(() => {
        // Check for existing consent in localStorage
        const storedConsent = localStorage.getItem('meta_tracking_consent');
        if (storedConsent === 'true') {
            setConsentGiven(true);
        }

        // Initialize if DNT is not respected or consent is given
        if (!respectDoNotTrack || storedConsent === 'true') {
            const success = initMetaPixel();
            setIsInitialized(success);
        }
    }, [respectDoNotTrack]);

    /**
     * Grant tracking consent
     */
    const grantConsent = useCallback(() => {
        setConsentGiven(true);
        localStorage.setItem('meta_tracking_consent', 'true');

        if (!isInitialized) {
            const success = initMetaPixel();
            setIsInitialized(success);
        }
    }, [isInitialized]);

    /**
     * Revoke tracking consent
     */
    const revokeConsent = useCallback(() => {
        setConsentGiven(false);
        localStorage.setItem('meta_tracking_consent', 'false');
        // Note: Pixel cannot be fully unloaded once loaded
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
            trackPageView();
        }
    }, [location.pathname, autoTrackPageViews, shouldTrack, isInitialized]);

    /**
     * Wrapped tracking functions that respect consent
     */
    const track = useCallback((eventName, eventData = {}, userData = {}) => {
        if (!shouldTrack() || !isInitialized) {
            console.log('[Meta Provider] Tracking blocked - no consent or not initialized');
            return null;
        }
        return trackEvent(eventName, eventData, userData);
    }, [shouldTrack, isInitialized]);

    const trackViewContentWrapped = useCallback((product) => {
        if (!shouldTrack() || !isInitialized) return null;
        return trackViewContent(product);
    }, [shouldTrack, isInitialized]);

    const trackAddToCartWrapped = useCallback((product, quantity) => {
        if (!shouldTrack() || !isInitialized) return null;
        return trackAddToCart(product, quantity);
    }, [shouldTrack, isInitialized]);

    const trackInitiateCheckoutWrapped = useCallback((cartItems, totalValue) => {
        if (!shouldTrack() || !isInitialized) return null;
        return trackInitiateCheckout(cartItems, totalValue);
    }, [shouldTrack, isInitialized]);

    const trackAddPaymentInfoWrapped = useCallback((totalValue) => {
        if (!shouldTrack() || !isInitialized) return null;
        return trackAddPaymentInfo(totalValue);
    }, [shouldTrack, isInitialized]);

    const trackPurchaseWrapped = useCallback((order, items) => {
        if (!shouldTrack() || !isInitialized) return null;
        return trackPurchase(order, items);
    }, [shouldTrack, isInitialized]);

    const trackSearchWrapped = useCallback((searchQuery) => {
        if (!shouldTrack() || !isInitialized) return null;
        return trackSearch(searchQuery);
    }, [shouldTrack, isInitialized]);

    const trackLeadWrapped = useCallback((leadData) => {
        if (!shouldTrack() || !isInitialized) return null;
        return trackLead(leadData);
    }, [shouldTrack, isInitialized]);

    const trackCompleteRegistrationWrapped = useCallback((registrationData) => {
        if (!shouldTrack() || !isInitialized) return null;
        return trackCompleteRegistration(registrationData);
    }, [shouldTrack, isInitialized]);

    const trackContactWrapped = useCallback(() => {
        if (!shouldTrack() || !isInitialized) return null;
        return trackContact();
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
        trackEvent: track,

        // E-commerce events
        trackPageView,
        trackViewContent: trackViewContentWrapped,
        trackAddToCart: trackAddToCartWrapped,
        trackInitiateCheckout: trackInitiateCheckoutWrapped,
        trackAddPaymentInfo: trackAddPaymentInfoWrapped,
        trackPurchase: trackPurchaseWrapped,

        // Other standard events
        trackSearch: trackSearchWrapped,
        trackLead: trackLeadWrapped,
        trackCompleteRegistration: trackCompleteRegistrationWrapped,
        trackContact: trackContactWrapped,

        // Utilities
        generateEventId,
        hashUserData,
        getBrowserUserData,

        // Direct access (use with caution)
        trackPixelEvent,
        sendServerEvent,
    };

    return (
        <MetaContext.Provider value={contextValue}>
            {children}
        </MetaContext.Provider>
    );
}

/**
 * Hook to access Meta tracking functionality
 * @returns {Object} Meta tracking context
 */
export function useMeta() {
    const context = useContext(MetaContext);
    if (!context) {
        throw new Error('useMeta must be used within a MetaProvider');
    }
    return context;
}

/**
 * Cookie Consent Banner Component (Optional)
 * Displays a GDPR-compliant consent banner
 */
export function MetaConsentBanner({
    onAccept,
    onDecline,
    className = '',
    customStyles = {}
}) {
    const { consentGiven, grantConsent, revokeConsent } = useMeta();
    const [dismissed, setDismissed] = useState(false);

    // Check if banner was already dismissed
    useEffect(() => {
        const wasHandled = localStorage.getItem('meta_tracking_consent') !== null;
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

export default MetaProvider;
