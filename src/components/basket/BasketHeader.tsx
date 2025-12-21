import {ArrowLeft} from "lucide-react"
import type {RefObject} from "react";

interface BasketHeaderProps {
    refElement: RefObject<HTMLDivElement | null>
    isVisible: boolean
    itemCount: number
    navigate: (path: string) => void
}

export default function BasketHeader(props: BasketHeaderProps) {
    const {refElement, isVisible, itemCount, navigate} = props

    return (
        <div
            ref={refElement}
            className={`mb-12 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
        >
            <div className="relative">
                <div
                    className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl blur-3xl"/>
                <div className="relative">
                    <button
                        onClick={() => navigate("/store")}
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform"/>
                        <span className="text-sm font-medium">Continue Shopping</span>
                    </button>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center">
                        <span
                            className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                            Shopping Cart
                        </span>
                    </h1>

                    <p className="text-lg text-muted-foreground text-center">
                        {itemCount > 0
                            ? `${itemCount} item${itemCount !== 1 ? "s" : ""} in your cart`
                            : "Your cart is empty"}
                    </p>
                </div>
            </div>
        </div>
    )
}
