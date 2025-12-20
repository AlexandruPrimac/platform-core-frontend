"use client"

import {useEffect, useState} from "react"
import {useNavigate, useSearchParams} from "react-router-dom"
import {CheckCircle, Gamepad2, Home, Loader2, Receipt} from "lucide-react"
import Navbar from "../components/common/Navbar.tsx"
import Footer from "../components/common/Footer"
import {useBasketContext} from "../context/basket/BasketContext.tsx"
import {toast} from "sonner"
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx";

export default function SuccessPage() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const {setBasketId} = useBasketContext()
    const [isProcessing, setIsProcessing] = useState(true)

    const orderId = searchParams.get("orderId")
    const sessionId = searchParams.get("session_id")

    useEffect(() => {
        // Clear the basket after successful payment
        const clearBasket = () => {
            setBasketId(null)
            localStorage.removeItem("basketId")
            toast.success("Order completed successfully!")
            setIsProcessing(false)
        }

        // Simulate a brief processing delay for better UX
        const timer = setTimeout(clearBasket, 1500)
        return () => clearTimeout(timer)
    }, [setBasketId])

    if (isProcessing) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-16 h-16 text-primary animate-spin mx-auto mb-4"/>
                    <p className="text-lg text-muted-foreground">Processing your order...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="max-w-4xl mx-auto px-4 pt-32 pb-16">
                {/* Success Animation */}
                <div className="text-center mb-12 animate-in fade-in zoom-in duration-500">
                    <div className="relative inline-block mb-6">
                        <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full animate-pulse"/>
                        <CheckCircle className="w-24 h-24 text-green-500 relative animate-bounce" strokeWidth={2}/>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-balance">
                        <span
                            className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                            Payment Successful!
                        </span>
                    </h1>

                    <p className="text-xl text-muted-foreground">
                        Thank you for your purchase. Your games are ready to play!
                    </p>
                </div>

                {/* Order Details Card */}
                <div
                    className="glass-effect border-2 border-green-500/30 rounded-2xl p-8 mb-8 animate-in slide-in-from-bottom duration-700 delay-200">
                    <div className="flex items-center gap-3 mb-6">
                        <Receipt className="w-6 h-6 text-green-500"/>
                        <h2 className="text-2xl font-bold text-foreground">Order Details</h2>
                    </div>

                    <div className="space-y-4">
                        <div
                            className="flex justify-between items-center p-4 bg-background/50 rounded-xl border border-border">
                            <span className="text-muted-foreground font-medium">Order ID</span>
                            <span className="text-foreground font-mono text-sm bg-primary/10 px-3 py-1 rounded-lg">
                                {orderId}
                            </span>
                        </div>

                        <div
                            className="flex justify-between items-center p-4 bg-background/50 rounded-xl border border-border">
                            <span className="text-muted-foreground font-medium">Session ID</span>
                            <span className="text-foreground font-mono text-xs bg-primary/10 px-3 py-1 rounded-lg">
                                {sessionId?.substring(0, 30)}...
                            </span>
                        </div>

                        <div
                            className="flex justify-between items-center p-4 bg-green-500/10 rounded-xl border border-green-500/20">
                            <span className="text-green-600 dark:text-green-400 font-medium">Status</span>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/>
                                <span className="text-green-600 dark:text-green-400 font-bold">Completed</span>
                            </div>
                        </div>
                    </div>

                    {/* Confirmation Message */}
                    <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl">
                        <p className="text-sm text-muted-foreground text-center">
                            A confirmation email has been sent to your registered email address.
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-bottom duration-700 delay-300">
                    <button
                        onClick={() => navigate("/library")}
                        className="flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground px-8 py-5 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-primary/30 border-2 border-transparent hover:border-white/10 group"
                    >
                        <Gamepad2 className="w-6 h-6 group-hover:scale-110 transition-transform"/>
                        Go to Library
                    </button>

                    <button
                        onClick={() => navigate("/")}
                        className="flex items-center justify-center gap-3 bg-background/50 hover:bg-background border-2 border-border hover:border-primary text-foreground px-8 py-5 rounded-xl font-bold text-lg transition-all"
                    >
                        <Home className="w-6 h-6"/>
                        Back to Home
                    </button>
                </div>

                {/* Additional Info */}
                <div className="mt-12 text-center animate-in fade-in duration-1000 delay-500">
                    <p className="text-sm text-muted-foreground mb-2">
                        Need help? Contact our support team
                    </p>
                    <a
                        href="mailto:support@banditgames.com"
                        className="text-primary hover:text-primary/80 font-medium underline underline-offset-2"
                    >
                        support@banditgames.com
                    </a>
                </div>
            </main>

            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    )
}