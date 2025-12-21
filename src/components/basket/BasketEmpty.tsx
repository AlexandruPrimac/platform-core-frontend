import {ArrowLeft, ShoppingCart} from "lucide-react"

interface BasketEmptyProps {
    navigate: (path: string) => void
}

export default function BasketEmpty({navigate}: BasketEmptyProps) {
    return (
        <div className="text-center py-24">
            <div className="mb-6 flex justify-center">
                <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"/>
                    <ShoppingCart className="w-20 h-20 text-primary/60 relative animate-bounce"/>
                </div>
            </div>

            <h2 className="text-3xl font-bold mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">Discover amazing games in our store</p>

            <button
                onClick={() => navigate("/store")}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-semibold transition-all shadow-lg"
            >
                <ArrowLeft className="w-5 h-5"/>
                Browse Store
            </button>
        </div>
    )
}
