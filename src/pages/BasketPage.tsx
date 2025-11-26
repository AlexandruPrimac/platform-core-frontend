"use client"

import {ArrowLeft, Check, CreditCard, Loader2, ShoppingCart, Trash2} from "lucide-react"
import {useBasketContext} from "../context/BasketContext"
import {useBasket, useClearBasket, useRemoveFromBasket} from "../hooks/storeHooks"
import {PaymentApi} from "../services/paymentService"
import Footer from "../components/common/Footer"
import {useNavigate} from "react-router-dom"
import {toast} from "sonner"
import Navbar from "../components/common/Navbar.tsx"
import {useScrollAnimation} from "../hooks/useScrollAnimation.ts"
import {useState} from "react"

export default function BasketPage() {
    const navigate = useNavigate()
    const {basketId} = useBasketContext()
    const {data: basket} = useBasket(basketId!)
    const removeItem = useRemoveFromBasket(basketId!)
    const clearBasket = useClearBasket(basketId!)
    const {ref, isVisible} = useScrollAnimation()
    const [isCheckingOut, setIsCheckingOut] = useState(false)

    const totalPrice = basket?.items.reduce((sum, item) => sum + item.price, 0) || 0
    const itemCount = basket?.items.length || 0

    const handleRemoveItem = (gameId: string) => {
        removeItem.mutate(gameId)
        toast.success("Item removed from basket")
    }

    const handleClearBasket = () => {
        clearBasket.mutate()
        toast.success("Basket cleared")
    }

    const handleCheckout = async () => {
        if (!basketId) {
            toast.error("No basket found")
            return
        }

        setIsCheckingOut(true)

        try {
            toast.loading("Creating checkout session...", {id: "checkout"})

            const response = await PaymentApi.createPaymentSession(basketId)

            toast.success("Redirecting to checkout...", {id: "checkout"})

            // Redirect to Stripe checkout
            window.location.href = response.url
        } catch (error: any) {
            console.error("Checkout error:", error)
            toast.error(error.response?.data?.error || "Failed to create checkout session", {id: "checkout"})
            setIsCheckingOut(false)
        }
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="max-w-7xl mx-auto px-4 pt-32 pb-16 relative">
                <div
                    ref={ref}
                    className={`mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                >
                    {/* Header with gradient background */}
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

                            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-balance text-center">
                                  <span
                                      className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                                        Shopping Cart
                                  </span>
                            </h1>

                            <p className="text-lg text-muted-foreground">
                                {itemCount > 0 ? `${itemCount} item${itemCount !== 1 ? 's' : ''} in your cart` : 'Your cart is empty'}
                            </p>
                        </div>
                    </div>
                </div>

                {itemCount === 0 ? (
                    <div className="text-center py-24">
                        <div className="mb-6 flex justify-center">
                            <div className="relative">
                                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"/>
                                <ShoppingCart className="w-20 h-20 text-primary/60 relative animate-bounce"/>
                            </div>
                        </div>
                        <h2 className="text-3xl font-bold text-foreground mb-2">Your cart is empty</h2>
                        <p className="text-muted-foreground mb-8">Discover amazing games in our store</p>
                        <button
                            onClick={() => navigate("/store")}
                            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground rounded-xl font-semibold transition-all shadow-lg hover:shadow-primary/30 border-2 border-transparent hover:border-white/10"
                        >
                            <ArrowLeft className="w-5 h-5"/>
                            Browse Store
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">
                            <div className="mb-4">
                                <h2 className="text-xl font-bold text-foreground">Cart Items</h2>
                            </div>

                            {basket?.items.map((item, index) => (
                                <div
                                    key={item.gameId}
                                    className={`group relative glass-effect border-2 border-border/50 rounded-2xl p-6 hover:border-primary/50 transition-all duration-500 ${
                                        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                                    }`}
                                    style={{transitionDelay: `${(index + 1) * 50}ms`}}
                                >
                                    <div className="flex items-center gap-6">
                                        {/* Game Image */}
                                        <div className="relative flex-shrink-0">
                                            <div
                                                className="w-24 h-24 rounded-xl overflow-hidden border-2 border-primary/20 group-hover:border-primary/40 transition-colors">
                                                <img
                                                    src={item.iconUrl || "/placeholder.svg?height=96&width=96&query=game"}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                />
                                            </div>
                                        </div>

                                        {/* Game Info */}
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold text-foreground text-xl mb-2 group-hover:text-primary transition-colors truncate">
                                                {item.name}
                                            </h3>
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                                    {item.price === 0 ? "Free" : `€${item.price.toFixed(2)}`}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => handleRemoveItem(item.gameId)}
                                            className="p-3 hover:bg-destructive/10 text-destructive/70 hover:text-destructive rounded-xl transition-all group/btn border-2 border-transparent hover:border-destructive/20"
                                            aria-label="Remove item"
                                        >
                                            <Trash2 className="w-5 h-5 group-hover/btn:scale-110 transition-transform"/>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div
                            className={`h-fit transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                        >
                            <div
                                className="glass-effect border-2 border-primary/30 rounded-2xl p-8 sticky top-24 shadow-xl">
                                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                                    <div className="w-1 h-6 bg-gradient-to-b from-primary to-accent rounded-full"/>
                                    Order Summary
                                </h2>

                                <div className="space-y-4 mb-6 pb-6 border-b-2 border-border">
                                    <div className="flex justify-between items-center">
                                        <span
                                            className="text-muted-foreground">Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                                        <span
                                            className="text-foreground font-semibold text-lg">€{totalPrice.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-muted-foreground">Shipping</span>
                                        <span className="text-green-500 font-semibold">Free</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-muted-foreground">Tax</span>
                                        <span className="text-foreground font-semibold">€0.00</span>
                                    </div>
                                </div>

                                <div
                                    className="flex justify-between items-center text-xl font-bold mb-8 p-4 bg-primary/10 rounded-xl border border-primary/20">
                                    <span className="text-foreground">Total</span>
                                    <span
                                        className="text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                        €{totalPrice.toFixed(2)}
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    <button
                                        onClick={handleCheckout}
                                        disabled={isCheckingOut}
                                        className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 disabled:from-primary/50 disabled:to-accent/50 text-primary-foreground px-6 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 group shadow-lg hover:shadow-primary/30 border-2 border-transparent hover:border-white/10 active:scale-95"
                                    >
                                        {isCheckingOut ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin"/>
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                <CreditCard
                                                    className="w-5 h-5 group-hover:scale-110 transition-transform"/>
                                                Proceed to Checkout
                                            </>
                                        )}
                                    </button>

                                    <button
                                        onClick={handleClearBasket}
                                        disabled={isCheckingOut}
                                        className="w-full px-6 py-3 bg-destructive/10 hover:bg-destructive/20 disabled:bg-destructive/5 text-destructive rounded-xl font-semibold transition-all border-2 border-destructive/20 hover:border-destructive/40"
                                    >
                                        Clear Cart
                                    </button>
                                </div>

                                {/* Security Badge */}
                                <div className="mt-6 pt-6 border-t-2 border-border">
                                    <div
                                        className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                                        <Check className="w-4 h-4 text-green-500"/>
                                        <span>Secure checkout powered by Stripe</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <Footer/>
        </div>
    )
}