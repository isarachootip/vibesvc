"use client";

import { useState, useEffect } from "react";
import { WifiOff } from "lucide-react";

export function OfflineIndicator() {
    const [isOffline, setIsOffline] = useState(false);

    useEffect(() => {
        const handleOffline = () => setIsOffline(true);
        const handleOnline = () => setIsOffline(false);

        // Check initial state
        if (typeof navigator !== "undefined" && !navigator.onLine) {
            setIsOffline(true);
        }

        window.addEventListener("offline", handleOffline);
        window.addEventListener("online", handleOnline);

        return () => {
            window.removeEventListener("offline", handleOffline);
            window.removeEventListener("online", handleOnline);
        };
    }, []);

    if (!isOffline) return null;

    return (
        <div className="bg-red-500 text-white text-center py-2 px-4 flex items-center justify-center gap-2 fixed bottom-0 w-full z-50">
            <WifiOff className="h-5 w-5" />
            <span className="font-medium">You are offline. Changes will be synced when you reconnect.</span>
        </div>
    );
}
