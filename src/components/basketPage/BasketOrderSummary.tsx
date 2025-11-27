import {Check, CreditCard, Loader2} from "lucide-react"

interface BasketOrderSummaryProps {
    itemCount: number
    totalPrice: number
    isVisible: boolean
    isCheckingOut: boolean
    handleCheckout: () => void
    handleClearBasket: () => void
}

export default function BasketOrderSummary({
                                               itemCount,
                                               totalPrice,
                                               isVisible,
                                               isCheckingOut,
                                               handleCheckout,
                                               handleClearBasket
                                           }: BasketOrderSummaryProps) {

    return (
        <div
            className={`h-fit transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
        >
            <div className="glass-effect border-2 border-primary/30 rounded-2xl p-8 sticky top-24 shadow-xl">

                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <div className="w-1 h-6 bg-gradient-to-b from-primary to-accent rounded-full"/>
                    Order Summary
                </h2>

                <div className="space-y-4 mb-6 pb-6 border-b">
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">
                            Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
                        </span>
                        <span className="text-lg font-semibold">€{totalPrice.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="text-green-500 font-semibold">Free</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Tax</span>
                        <span className="font-semibold">€0.00</span>
                    </div>
                </div>

                <div
                    className="flex justify-between items-center text-xl font-bold mb-8 p-4 bg-primary/10 rounded-xl border border-primary/20">
                    <span>Total</span>
                    <span className="text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        €{totalPrice.toFixed(2)}
                    </span>
                </div>

                {/* Checkout */}
                <div className="space-y-3">
                    <button
                        onClick={handleCheckout}
                        disabled={isCheckingOut}
                        className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-3"
                    >
                        {isCheckingOut ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin"/>
                                Processing...
                            </>
                        ) : (
                            <>
                                <CreditCard className="w-5 h-5"/>
                                Proceed to Checkout
                            </>
                        )}
                    </button>

                    <button
                        onClick={handleClearBasket}
                        disabled={isCheckingOut}
                        className="w-full px-6 py-3 bg-destructive/10 text-destructive rounded-xl font-semibold"
                    >
                        Clear Cart
                    </button>
                </div>

                {/* Security badge */}
                <div
                    className="mt-6 pt-6 border-t flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-green-500"/>
                    Secure checkout powered by Stripe
                </div>

            </div>
        </div>
    )
}
