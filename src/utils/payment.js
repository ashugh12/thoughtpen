/**
 * payment.js
 * Handles payment configuration and redirection logic.
 */

// Dummy Wise Link (Placeholder)
// Replace this with your actual Wise payment link or payment gateway URL
export const WISE_PAYMENT_LINK = "https://wise.com/pay/me/dummy-link-placeholder";

export const PAYMENT_CONFIG = {
    currency: 'USD',
    planPrice: 2.99,
    provider: 'Wise'
};

/**
 * Initiates the payment process.
 * Currently redirects to the configured Wise link.
 */
export const initiatePayment = () => {
    // In a real app, you might pass user ID or session params here
    // window.location.href = `${WISE_PAYMENT_LINK}?ref=thoughtpen_user_${Date.now()}`;

    // For now, just open the link in a new tab
    window.open(WISE_PAYMENT_LINK, '_blank');

    // Return a promise that could be used for verifying payment status if we had a backend
    return new Promise((resolve) => {
        // Simulating a listener for payment completion (not possible with just a static link without backend webhooks)
        console.log("Payment initiated via Wise...");
        resolve({ status: 'initiated', provider: 'wise' });
    });
};
