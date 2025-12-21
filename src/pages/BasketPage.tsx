import {useBasketContext} from "../context/basket/BasketContext.tsx"
import {useBasket, useClearBasket, useRemoveFromBasket} from "../hooks/store/useStore.ts"
import {PaymentApi} from "../services/store/paymentService.ts"
import Footer from "../components/common/Footer"
import Navbar from "../components/common/Navbar"
import {useScrollAnimation} from "../hooks/animation/useScrollAnimation.ts"
import {useNavigate} from "react-router-dom"
import {toast} from "sonner"
import {useState} from "react"
import BasketHeader from "../components/basket/BasketHeader.tsx";
import BasketEmpty from "../components/basket/BasketEmpty.tsx";
import BasketItemsList from "../components/basket/BasketItemList.tsx";
import BasketOrderSummary from "../components/basket/BasketOrderSummary.tsx";
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx";


export default function BasketPage() {
    const navigate = useNavigate()
    const {basketId} = useBasketContext()
    const {data: basket} = useBasket(basketId!)
    const removeItem = useRemoveFromBasket()
    const clearBasket = useClearBasket()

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

            window.location.href = response.url
        } catch (error: unknown) {
            console.error("Checkout error:", error)

            const err = error as { response?: { data?: { error?: string } } }

            toast.error(err.response?.data?.error || "Failed to create checkout session", {id: "checkout"})
            setIsCheckingOut(false)
        }
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="max-w-7xl mx-auto px-4 pt-32 pb-16 relative">

                <BasketHeader
                    refElement={ref}
                    isVisible={isVisible}
                    itemCount={itemCount}
                    navigate={navigate}
                />

                {itemCount === 0 ? (
                    <BasketEmpty navigate={navigate}/>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <BasketItemsList
                            basket={basket}
                            isVisible={isVisible}
                            handleRemoveItem={handleRemoveItem}
                        />

                        <BasketOrderSummary
                            itemCount={itemCount}
                            totalPrice={totalPrice}
                            isVisible={isVisible}
                            isCheckingOut={isCheckingOut}
                            handleCheckout={handleCheckout}
                            handleClearBasket={handleClearBasket}
                        />
                    </div>
                )}

            </main>

            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    )
}