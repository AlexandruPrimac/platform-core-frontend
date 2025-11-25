import {ArrowLeft, Check, ShoppingCart, Trash2} from "lucide-react"
import {useBasket} from "../hooks/useBasket"
import {useNavigate} from "react-router-dom"

import {toast} from "sonner"
import Navbar from "../components/common/Navbar.tsx";
import {useScrollAnimation} from "../hooks/useScrollAnimation.ts";
import Footer from "../components/common/Footer.tsx";

export default function BasketPage() {
    const navigate = useNavigate()
    const {basket, isLoading, removeItem, clearBasket, itemCount, totalPrice} = useBasket()
    const {ref, isVisible} = useScrollAnimation()

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <Navbar/>
                <main className="max-w-7xl mx-auto px-4 pt-24 pb-12">
                    <div className="flex items-center justify-center py-24">
                        <div className="animate-spin">
                            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full"/>
                        </div>
                    </div>
                </main>
                <Footer/>
            </div>
        )
    }

    const handleRemoveItem = (gameId: string) => {
        removeItem(gameId)
        toast.success("Item removed from basket")
    }

    const handleClearBasket = () => {
        clearBasket()
        toast.success("Basket cleared")
    }

    const handleCheckout = () => {
        toast.success("Proceeding to checkout...")
        setTimeout(() => {
            navigate("/checkout")
        }, 500)
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="max-w-4xl mx-auto px-4 pt-24 pb-12">
                {/* Header */}
                <div
                    ref={ref}
                    className={`mb-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <ShoppingCart className="w-8 h-8 text-primary"/>
                        <h1 className="text-4xl font-bold text-foreground">Shopping Cart</h1>
                    </div>
                </div>

                {itemCount === 0 ? (
                    <div className="text-center py-16">
                        <ShoppingCart className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4"/>
                        <p className="text-xl text-muted-foreground mb-4">Your cart is empty</p>
                        <p className="text-sm text-muted-foreground mb-6">Add some games to get started</p>
                        <button
                            onClick={() => navigate("/store")}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all"
                        >
                            <ArrowLeft className="w-4 h-4"/>
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Items List */}
                        <div className="lg:col-span-2 space-y-4">
                            {basket?.items.map((item, index) => (
                                <div
                                    key={item.gameId}
                                    className={`flex items-center gap-4 p-4 bg-input border border-border rounded-lg hover:border-primary transition-all duration-500 ${
                                        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                                    }`}
                                    style={{transitionDelay: `${(index + 1) * 50}ms`}}
                                >
                                    {/* Game Image */}
                                    <img
                                        src={item.iconUrl || "/placeholder.svg?height=80&width=80&query=game"}
                                        alt={item.name}
                                        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                                    />

                                    {/* Game Info */}
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-foreground text-lg">{item.name}</h3>
                                        <p className="text-primary font-bold text-lg mt-1">€{item.price.toFixed(2)}</p>
                                    </div>

                                    {/* Remove Button */}
                                    <button
                                        onClick={() => handleRemoveItem(item.gameId)}
                                        className="p-2 hover:bg-destructive/10 text-destructive hover:text-destructive rounded-lg transition-all"
                                        aria-label="Remove item"
                                    >
                                        <Trash2 className="w-5 h-5"/>
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Summary */}
                        <div
                            className={`h-fit p-6 bg-input border border-purple-500/30 rounded-lg sticky top-24 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                        >
                            <h2 className="text-xl font-bold text-foreground mb-4">Order Summary</h2>

                            <div className="space-y-3 mb-6 pb-6 border-b border-border">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Items ({itemCount})</span>
                                    <span className="text-foreground font-medium">€{totalPrice.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Shipping</span>
                                    <span className="text-foreground font-medium">Free</span>
                                </div>
                            </div>

                            <div className="flex justify-between text-lg font-bold mb-6 text-foreground">
                                <span>Total</span>
                                <span className="text-primary">€{totalPrice.toFixed(2)}</span>
                            </div>

                            <button
                                onClick={handleCheckout}
                                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 group mb-3"
                            >
                                <Check className="w-5 h-5 group-hover:scale-110 transition-transform"/>
                                Proceed to Checkout
                            </button>

                            {itemCount > 0 && (
                                <button
                                    onClick={handleClearBasket}
                                    className="w-full px-6 py-2 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-lg font-medium transition-all"
                                >
                                    Clear Basket
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </main>
            <Footer/>
        </div>
    )
}
