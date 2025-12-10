import {useEffect, useRef, useState} from 'react';

import {Bot, Send, User, X} from 'lucide-react';
import {useChatbot} from "../../hooks/useChatBot.ts";

interface ChatbotProps {
    gameId?: string | null;
    onClose?: () => void;
}

export const Chatbot = ({gameId, onClose}: ChatbotProps) => {
    const [inputMessage, setInputMessage] = useState('');
    const {messages, isLoading, error, sendMessage} = useChatbot(gameId);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({behavior: 'smooth'});
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (inputMessage.trim() && !isLoading) {
            await sendMessage(inputMessage);
            setInputMessage('');
        }
    };

    return (
        <div className="flex flex-col h-full bg-white rounded-lg shadow-lg">
            {/* Header */}
            <div
                className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
                <div className="flex items-center gap-2">
                    <Bot className="w-6 h-6"/>
                    <h2 className="text-lg font-semibold">BanditGames Assistant</h2>
                </div>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="hover:bg-white/20 p-1 rounded transition"
                    >
                        <X className="w-5 h-5"/>
                    </button>
                )}
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.length === 0 && (
                    <div className="text-center text-gray-500 mt-8">
                        <Bot className="w-12 h-12 mx-auto mb-3 text-gray-400"/>
                        <p className="text-sm">Ask me anything about games or the platform!</p>
                    </div>
                )}

                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex gap-3 ${
                            message.role === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                    >
                        {message.role === 'assistant' && (
                            <div
                                className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                                <Bot className="w-5 h-5 text-purple-600"/>
                            </div>
                        )}

                        <div
                            className={`max-w-[75%] rounded-lg p-3 ${
                                message.role === 'user'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white border border-gray-200 text-gray-800'
                            }`}
                        >
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            <span className="text-xs opacity-70 mt-1 block">
                {message.timestamp.toLocaleTimeString()}
              </span>
                        </div>

                        {message.role === 'user' && (
                            <div
                                className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                                <User className="w-5 h-5 text-blue-600"/>
                            </div>
                        )}
                    </div>
                ))}

                {isLoading && (
                    <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                            <Bot className="w-5 h-5 text-purple-600"/>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-lg p-3">
                            <div className="flex gap-1">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"/>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"/>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"/>
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef}/>
            </div>

            {/* Error Display */}
            {error && (
                <div className="px-4 py-2 bg-red-50 border-t border-red-200 text-red-600 text-sm">
                    {error}
                </div>
            )}

            {/* Input Area */}
            <form onSubmit={handleSubmit} className="p-4 border-t bg-white rounded-b-lg">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        placeholder="Ask me anything..."
                        disabled={isLoading}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 disabled:bg-gray-100"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !inputMessage.trim()}
                        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition flex items-center gap-2"
                    >
                        <Send className="w-4 h-4"/>
                        Send
                    </button>
                </div>
            </form>
        </div>
    );
};