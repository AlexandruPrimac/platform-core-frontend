import React, {createContext, useContext, useEffect, useState} from "react";
import {basketService} from "../../services/store/basketService.ts";
import SecurityContext from "../security/SecurityContext.ts";

interface BasketContextType {
    basketId: string | null;
    setBasketId: (id: string | null) => void;
    resetBasket: () => Promise<void>;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

/**
 * BasketProvider manages the shopping basket state across the application.
 *
 * Key behaviors:
 * - Persists basketId to localStorage for session continuity
 * - Automatically creates a new basket when user is authenticated but has no basket
 * - Provides methods to update and reset the basket
 */
export const BasketProvider = ({children}: { children: React.ReactNode }) => {
    const {isInitialised, isAuthenticated} = useContext(SecurityContext);

    // Initialize basketId from localStorage, filtering out invalid values
    const [basketId, setBasketId] = useState<string | null>(() => {
        const stored = localStorage.getItem("basketId");
        if (!stored || stored === "undefined" || stored === "null") {
            return null;
        }
        return stored;
    });

    /**
     * Updates the basket ID in both state and localStorage.
     * Removes from localStorage if id is null/undefined.
     */
    const updateBasketId = (id: string | null) => {
        if (id) {
            localStorage.setItem("basketId", id);
            setBasketId(id);
        } else {
            localStorage.removeItem("basketId");
            setBasketId(null);
        }
    };

    /**
     * Creates a new basket session on the server.
     * Only executes if authentication is fully initialized and user is logged in.
     *
     * Use this when:
     * - User's basket has expired or been cleared
     * - Starting a fresh shopping session
     */
    const resetBasket = async () => {
        // GUARD: Wait for Keycloak to init AND be authenticated
        if (!isInitialised || !isAuthenticated()) {
            console.log("Waiting for auth to initialize...");
            return;
        }

        try {
            console.log("Creating new basket session...");
            const newBasket = await basketService.createBasket();
            updateBasketId(newBasket.basketId);
        } catch (error) {
            console.error("Failed to create basket", error);
        }
    };

    /**
     * Auto-create basket on mount if:
     * 1. Authentication is fully initialized
     * 2. User is logged in
     * 3. No basket ID exists yet
     *
     * This ensures authenticated users always have an active basket ready.
     */
    useEffect(() => {
        if (isInitialised && isAuthenticated() && !basketId) {
            resetBasket();
        }
    }, [isInitialised, isAuthenticated, basketId]);

    return (
        <BasketContext.Provider value={{
            basketId,
            setBasketId: updateBasketId,
            resetBasket
        }}>
            {children}
        </BasketContext.Provider>
    );
};

/**
 * Hook to access basket context.
 * Must be used within a BasketProvider.
 *
 * @throws Error if used outside BasketProvider
 */
export const useBasketContext = () => {
    const ctx = useContext(BasketContext);
    if (!ctx) throw new Error("useBasketContext must be inside BasketProvider");
    return ctx;
};