import React, {createContext, useContext, useEffect, useState} from "react";
import {basketService} from "../../services/store/basketService.ts";
import SecurityContext from "../security/SecurityContext.ts";

interface BasketContextType {
    basketId: string | null;
    setBasketId: (id: string | null) => void;
    resetBasket: () => Promise<void>;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export const BasketProvider = ({children}: { children: React.ReactNode }) => {
    const {isInitialised, isAuthenticated} = useContext(SecurityContext);

    const [basketId, setBasketId] = useState<string | null>(() => {
        const stored = localStorage.getItem("basketId");
        if (!stored || stored === "undefined" || stored === "null") {
            return null;
        }
        return stored;
    });

    const updateBasketId = (id: string | null) => {
        if (id) {
            localStorage.setItem("basketId", id);
            setBasketId(id);
        } else {
            localStorage.removeItem("basketId");
            setBasketId(null);
        }
    };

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

    // 4. On Mount: Create basket ONLY if auth is ready, logged in, and ID is missing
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

export const useBasketContext = () => {
    const ctx = useContext(BasketContext);
    if (!ctx) throw new Error("useBasketContext must be inside BasketProvider");
    return ctx;
};