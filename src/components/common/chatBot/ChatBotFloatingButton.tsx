import {useState} from "react"
import {MessageCircle} from "lucide-react"
import {Chatbot} from "./ChatBot.tsx"

interface ChatbotFloatingButtonProps {
    gameId?: string | null
}

export const ChatbotFloatingButton = ({gameId}: ChatbotFloatingButtonProps) => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-primary/60 to-accent/60 text-foreground rounded-full shadow-2xl hover:shadow-primary/40 transition-all duration-300 hover:scale-125 flex items-center justify-center z-50 border border-primary/40 glass-effect glow-animation group"
                    aria-label="Open chatbot"
                >
                    <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform duration-200"/>
                    <div className="absolute inset-0 rounded-full border border-primary/20 animate-pulse"></div>
                </button>
            )}

            {isOpen && (
                <div className="fixed bottom-6 right-6 w-96 h-[600px] z-50 shadow-2xl rounded-xl animate-fade-in">
                    <div className="absolute inset-0 bg-black/20 rounded-xl backdrop-blur-sm"></div>
                    <div className="relative h-full">
                        <Chatbot gameId={gameId} onClose={() => setIsOpen(false)}/>
                    </div>
                </div>
            )}
        </>
    )
}
