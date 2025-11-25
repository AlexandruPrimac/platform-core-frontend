"use client"

import {ShoppingCart} from "lucide-react"

import {useNavigate} from "react-router-dom"
import {useBasket} from "../../hooks/useBasket.ts";

export default function BasketIcon() {
    const {itemCount} = useBasket()
    const navigate = useNavigate()

    return (
        <button
            onClick={() => navigate("/basket")}
            className="relative p-2 hover:bg-primary/10 rounded-lg transition-all"
            aria-label="Open shopping cart"
        >
            <ShoppingCart className="w-6 h-6 text-foreground hover:text-primary transition-colors"/>
            {itemCount > 0 && (
                <span
                    className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
            )}
        </button>
    )
}
