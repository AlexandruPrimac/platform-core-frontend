import {useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {Chatbot} from "./ChatBot.tsx";


interface ChatbotFloatingButtonProps {
    gameId?: string | null;
}

export const ChatbotFloatingButton = ({gameId}: ChatbotFloatingButtonProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Floating Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center z-50"
                    aria-label="Open chatbot"
                >
                    <MessageCircle className="w-6 h-6"/>
                </button>
            )}

            {/* Chatbot Window */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 w-96 h-[600px] z-50 shadow-2xl rounded-lg">
                    <Chatbot gameId={gameId} onClose={() => setIsOpen(false)}/>
                </div>
            )}
        </>
    );
};