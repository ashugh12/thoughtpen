/**
 * premiumManager.js
 * Handles premium state, trial timers, and feature locking.
 */

class PremiumManager {
    constructor() {
        this.isPremium = false;
        this.isTrialActive = false;
        this.trialEndTime = null;
        this.trialDuration = 5 * 60 * 1000; // 5 minutes
        this.listeners = [];
        this.hasUsedTrial = localStorage.getItem('thoughtpen_trial_used') === 'true';
    }

    // Subscribe to state changes
    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notify() {
        this.listeners.forEach(l => l(this.getState()));
    }

    getState() {
        return {
            isPremium: this.isPremium,
            isTrialActive: this.isTrialActive,
            remainingTime: this.getRemainingTime(),
            hasUsedTrial: this.hasUsedTrial
        };
    }

    getRemainingTime() {
        if (!this.isTrialActive || !this.trialEndTime) return 0;
        return Math.max(0, this.trialEndTime - Date.now());
    }

    startTrial() {
        if (this.hasUsedTrial) {
            alert("You have already used your free trial.");
            return false;
        }

        this.isTrialActive = true;
        this.isPremium = true; // Unlock features during trial
        this.trialEndTime = Date.now() + this.trialDuration;

        // Mark as used immediately so they can't refresh and try again
        this.hasUsedTrial = true;
        localStorage.setItem('thoughtpen_trial_used', 'true');

        this.notify();

        // Start internal ticker to notify UI of countdown
        // UI components should probably run their own interval for smooth rendering, 
        // but we can notify on status change (end).
        setTimeout(() => {
            this.endTrial();
        }, this.trialDuration);

        return true;
    }

    endTrial() {
        if (this.isTrialActive) {
            this.isTrialActive = false;
            this.isPremium = false;
            this.trialEndTime = null;
            this.notify();
            alert("Free Trial Ended! Please purchase to continue using Premium features.");
        }
    }

    setPremium(status) {
        this.isPremium = status;
        if (status) {
            this.isTrialActive = false; // Stop trial if purchased
            this.trialEndTime = null;
        }
        this.notify();
    }

    // Check if a specific feature is locked
    isLocked(featureName, isProFeature) {
        if (!isProFeature) return false;
        return !this.isPremium;
    }
}

const premiumManager = new PremiumManager();
export default premiumManager;
