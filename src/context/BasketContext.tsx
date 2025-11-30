import {createContext, useContext, useState} from "react";

interface BasketContextType {
    basketId: string | null;
    setBasketId: (id: string | null) => void; // Allow null
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export const BasketProvider = ({children}: { children: React.ReactNode }) => {
    const [basketId, setBasketId] = useState<string | null>(() => {
        const stored = localStorage.getItem("basketId");
        // Filter out invalid values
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

    return (
        <BasketContext.Provider value={{basketId, setBasketId: updateBasketId}}>
            {children}
        </BasketContext.Provider>
    );
};

export const useBasketContext = () => {
    const ctx = useContext(BasketContext);
    if (!ctx) throw new Error("useBasketContext must be inside provider");
    return ctx;
};