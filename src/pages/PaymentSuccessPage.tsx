import {useEffect, useState} from "react"
import {useNavigate, useSearchParams} from "react-router-dom"
import Navbar from "../components/common/Navbar.tsx"
import Footer from "../components/common/Footer.tsx"
import {useBasketContext} from "../context/basket/BasketContext.tsx"
import {toast} from "sonner"
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx"
import SuccessProcessing from "../components/sucessPayment/SucessProcessing.tsx";
import SuccessHero from "../components/sucessPayment/SuccessHero.tsx";
import OrderDetailsCard from "../components/sucessPayment/OrderDetailtsCard.tsx";
import SuccessActions from "../components/sucessPayment/SuccessAction.tsx";
import SupportInfo from "../components/sucessPayment/Info.tsx";


export default function SuccessPage() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const {setBasketId} = useBasketContext()

    const [isProcessing, setIsProcessing] = useState(true)

    // Read checkout identifiers from URL
    const orderId = searchParams.get("orderId")
    const sessionId = searchParams.get("session_id")

    /**
     * Clear basket after successful payment
     * Delay is intentional to allow UX transition
     */
    useEffect(() => {
        const clearBasket = () => {
            setBasketId(null)
            localStorage.removeItem("basketId")
            toast.success("Order completed successfully!")
            setIsProcessing(false)
        }

        const timer = setTimeout(clearBasket, 1500)
        return () => clearTimeout(timer)
    }, [setBasketId])

    // Processing / transition state
    if (isProcessing) {
        return <SuccessProcessing/>
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="max-w-4xl mx-auto px-4 pt-32 pb-16 space-y-12">
                <SuccessHero/>

                <OrderDetailsCard
                    orderId={orderId}
                    sessionId={sessionId}
                />

                <SuccessActions
                    onGoToLibrary={() => navigate("/library")}
                    onGoHome={() => navigate("/")}
                />

                <SupportInfo/>
            </main>

            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    )
}
