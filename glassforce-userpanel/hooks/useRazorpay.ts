import { useState, useCallback } from 'react';

export interface RazorpayOptions {
    key: string;
    amount: string | number;
    currency: string;
    name: string;
    description?: string;
    image?: string;
    order_id: string;
    handler: (response: any) => void;
    prefill?: {
        name?: string;
        email?: string;
        contact?: string;
    };
    notes?: Record<string, string>;
    theme?: {
        color?: string;
    };
}

declare global {
    interface Window {
        Razorpay: any;
    }
}

export const useRazorpay = () => {
    const [isLoaded, setIsLoaded] = useState(false);

    const loadRazorpayScript = useCallback(() => {
        return new Promise((resolve) => {
            if (window.Razorpay) {
                setIsLoaded(true);
                resolve(true);
                return;
            }
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => {
                setIsLoaded(true);
                resolve(true);
            };
            script.onerror = () => {
                resolve(false);
            };
            document.body.appendChild(script);
        });
    }, []);

    const openRazorpay = useCallback(async (options: RazorpayOptions) => {
        const loaded = await loadRazorpayScript();
        if (!loaded) {
            console.error("Razorpay SDK failed to load");
            return;
        }

        const rzp = new window.Razorpay(options);
        rzp.on("payment.failed", function (response: any) {
            console.error("Payment failed:", response.error);
        });
        rzp.open();
    }, [loadRazorpayScript]);

    return { loadRazorpayScript, openRazorpay, isLoaded };
};
