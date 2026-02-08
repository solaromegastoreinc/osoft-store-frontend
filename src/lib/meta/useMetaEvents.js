/**
 * Custom React Hooks for Meta Event Tracking
 * Simplifies tracking integration in React components
 * 
 * @version 1.0.0
 */

import { useCallback, useEffect, useRef } from 'react';
import { useMeta } from './MetaProvider';

/**
 * Hook for tracking product view with automatic cleanup
 * Use this on product detail pages
 * 
 * @param {Object} product - Product to track
 * @param {boolean} enabled - Whether tracking should occur
 */
export function useTrackViewContent(product, enabled = true) {
    const { trackViewContent, isInitialized } = useMeta();
    const hasTracked = useRef(false);

    useEffect(() => {
        if (!enabled || !product || !isInitialized || hasTracked.current) {
            return;
        }

        // Track only once per product view
        if (product.id) {
            trackViewContent({
                id: product.id || product._id,
                name: product.name || product.title,
                price: product.price,
                category: product.category || product.genre,
                currency: 'LKR',
            });
            hasTracked.current = true;
        }

        return () => {
            hasTracked.current = false;
        };
    }, [product?.id, enabled, isInitialized, trackViewContent]);
}

/**
 * Hook for tracking add to cart action
 * Returns a function to call when adding to cart
 * 
 * @returns {Function} addToCart tracking function
 */
export function useTrackAddToCart() {
    const { trackAddToCart } = useMeta();

    return useCallback((product, quantity = 1) => {
        if (!product) return;

        return trackAddToCart({
            id: product.id || product._id,
            name: product.name || product.title,
            price: product.price,
            currency: 'LKR',
        }, quantity);
    }, [trackAddToCart]);
}

/**
 * Hook for tracking checkout steps
 * Returns functions for each checkout stage
 */
export function useTrackCheckout() {
    const {
        trackInitiateCheckout,
        trackAddPaymentInfo,
        trackPurchase,
        isInitialized
    } = useMeta();

    const initiateCheckout = useCallback((cartItems, totalValue) => {
        if (!isInitialized || !cartItems?.length) return;
        return trackInitiateCheckout(cartItems, totalValue);
    }, [trackInitiateCheckout, isInitialized]);

    const addPaymentInfo = useCallback((totalValue) => {
        if (!isInitialized) return;
        return trackAddPaymentInfo(totalValue);
    }, [trackAddPaymentInfo, isInitialized]);

    const completePurchase = useCallback((order, items) => {
        if (!isInitialized || !order) return;
        return trackPurchase(order, items);
    }, [trackPurchase, isInitialized]);

    return {
        initiateCheckout,
        addPaymentInfo,
        completePurchase,
    };
}

/**
 * Hook for tracking search queries
 * Returns a function to track search events
 */
export function useTrackSearch() {
    const { trackSearch, isInitialized } = useMeta();
    const lastQuery = useRef('');
    const debounceTimer = useRef(null);

    return useCallback((searchQuery, debounceMs = 500) => {
        if (!isInitialized || !searchQuery) return;

        // Prevent duplicate tracking of same query
        if (searchQuery === lastQuery.current) return;

        // Debounce search tracking
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        debounceTimer.current = setTimeout(() => {
            lastQuery.current = searchQuery;
            trackSearch(searchQuery);
        }, debounceMs);
    }, [trackSearch, isInitialized]);
}

/**
 * Hook for tracking form submissions (leads, contacts)
 * Returns functions for lead and contact tracking
 */
export function useTrackForms() {
    const { trackLead, trackContact, trackCompleteRegistration, isInitialized } = useMeta();

    const trackLeadSubmission = useCallback((leadData = {}) => {
        if (!isInitialized) return;
        return trackLead(leadData);
    }, [trackLead, isInitialized]);

    const trackContactSubmission = useCallback(() => {
        if (!isInitialized) return;
        return trackContact();
    }, [trackContact, isInitialized]);

    const trackRegistration = useCallback((registrationData = {}) => {
        if (!isInitialized) return;
        return trackCompleteRegistration(registrationData);
    }, [trackCompleteRegistration, isInitialized]);

    return {
        trackLeadSubmission,
        trackContactSubmission,
        trackRegistration,
    };
}

/**
 * Hook for tracking custom events
 * Useful for tracking non-standard interactions
 */
export function useTrackCustomEvent() {
    const { trackEvent, isInitialized } = useMeta();

    return useCallback((eventName, eventData = {}, userData = {}) => {
        if (!isInitialized || !eventName) return;
        return trackEvent(eventName, eventData, userData);
    }, [trackEvent, isInitialized]);
}

/**
 * Hook for automatic scroll depth tracking
 * Tracks when users scroll to 25%, 50%, 75%, and 100%
 */
export function useTrackScrollDepth(enabled = true) {
    const { trackEvent, isInitialized } = useMeta();
    const trackedDepths = useRef(new Set());

    useEffect(() => {
        if (!enabled || !isInitialized) return;

        const milestones = [25, 50, 75, 100];

        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = Math.round((scrollTop / docHeight) * 100);

            milestones.forEach(milestone => {
                if (scrollPercent >= milestone && !trackedDepths.current.has(milestone)) {
                    trackedDepths.current.add(milestone);
                    trackEvent('ScrollDepth', { depth: milestone });
                }
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            trackedDepths.current.clear();
        };
    }, [enabled, isInitialized, trackEvent]);
}

/**
 * Hook for tracking time on page
 * Fires events at specified intervals (in seconds)
 */
export function useTrackTimeOnPage(intervals = [30, 60, 120, 300], enabled = true) {
    const { trackEvent, isInitialized } = useMeta();
    const trackedIntervals = useRef(new Set());

    useEffect(() => {
        if (!enabled || !isInitialized) return;

        const startTime = Date.now();
        let animationFrame;

        const checkTime = () => {
            const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);

            intervals.forEach(interval => {
                if (elapsedSeconds >= interval && !trackedIntervals.current.has(interval)) {
                    trackedIntervals.current.add(interval);
                    trackEvent('TimeOnPage', { seconds: interval });
                }
            });

            animationFrame = requestAnimationFrame(checkTime);
        };

        animationFrame = requestAnimationFrame(checkTime);

        return () => {
            cancelAnimationFrame(animationFrame);
            trackedIntervals.current.clear();
        };
    }, [enabled, isInitialized, intervals, trackEvent]);
}

export default {
    useTrackViewContent,
    useTrackAddToCart,
    useTrackCheckout,
    useTrackSearch,
    useTrackForms,
    useTrackCustomEvent,
    useTrackScrollDepth,
    useTrackTimeOnPage,
};
