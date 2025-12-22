import type React from "react"
import {useEffect, useRef, useState} from "react"
import {Bot, Send, User, X} from "lucide-react"
import {useChatbot} from "../../../hooks/chatbot/useChatBot.ts";


interface ChatbotProps {
    gameId?: string | null
    onClose?: () => void
}

export const Chatbot = ({gameId, onClose}: ChatbotProps) => {
    const [inputMessage, setInputMessage] = useState("")
    const {messages, isLoading, error, sendMessage} = useChatbot(gameId)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({behavior: "smooth"})
    }, [messages])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (inputMessage.trim() && !isLoading) {
            await sendMessage(inputMessage)
            setInputMessage("")
        }
    }

    return (
        <div
            className="flex flex-col h-full bg-gradient-to-b from-[#1a1435]/80 to-[#0f0a1a]/90 rounded-xl shadow-2xl glass-effect border border-primary/20 overflow-hidden">
            <div
                className="flex items-center justify-between p-4 bg-gradient-to-r from-primary/20 to-accent/20 border-b border-primary/20 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div
                            className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-lg opacity-75 animate-pulse"></div>
                        <Bot className="w-6 h-6 relative text-primary"/>
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-foreground">BanditGames Assistant</h2>
                        <p className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent text-foreground">Always
                            here to help</p>
                    </div>
                </div>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="hover:bg-primary/20 p-2 rounded-lg transition-all duration-200 hover:scale-110"
                        aria-label="Close chatbot"
                    >
                        <X className="w-5 h-5 text-primary"/>
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-transparent">
                {messages.length === 0 && (
                    <div className="text-center text-muted-foreground mt-16 animate-fade-in">
                        <div className="relative inline-block mb-4">
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-2xl opacity-20"></div>
                            <Bot className="w-16 h-16 relative text-primary/60"/>
                        </div>
                        <p className="text-sm font-medium">Ask me anything about games or the platform!</p>
                        <p className="text-xs mt-2">I'm here 24/7 to assist you</p>
                    </div>
                )}

                {messages.map((message, index) => (
                    <div
                        key={message.id}
                        className={`flex gap-3 animate-fade-in ${message.role === "user" ? "justify-end" : "justify-start"}`}
                        style={{animationDelay: `${index * 50}ms`}}
                    >
                        {message.role === "assistant" && (
                            <div
                                className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/40 to-accent/40 flex items-center justify-center flex-shrink-0 border border-primary/30 glass-effect">
                                <Bot className="w-5 h-5 text-primary"/>
                            </div>
                        )}

                        <div
                            className={`max-w-[75%] rounded-xl p-3 backdrop-blur-md transition-all duration-200 ${
                                message.role === "user"
                                    ? "bg-gradient-to-br from-primary/30 to-primary/20 text-foreground border border-primary/40 rounded-br-none glass-effect"
                                    : "bg-gradient-to-br from-secondary/20 to-secondary/10 text-foreground border border-secondary/30 rounded-bl-none glass-effect"
                            }`}
                        >
                            <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                            <span className="text-xs text-muted-foreground mt-2 block opacity-70">
                {message.timestamp.toLocaleTimeString()}
              </span>
                        </div>

                        {message.role === "user" && (
                            <div
                                className="w-8 h-8 rounded-full bg-gradient-to-br from-accent/40 to-primary/40 flex items-center justify-center flex-shrink-0 border border-accent/30 glass-effect">
                                <User className="w-5 h-5 text-accent"/>
                            </div>
                        )}
                    </div>
                ))}

                {isLoading && (
                    <div className="flex gap-3 justify-start animate-fade-in">
                        <div
                            className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/40 to-accent/40 flex items-center justify-center border border-primary/30 glass-effect">
                            <Bot className="w-5 h-5 text-primary"/>
                        </div>
                        <div
                            className="bg-gradient-to-br from-secondary/20 to-secondary/10 border border-secondary/30 rounded-xl p-3 glass-effect">
                            <div className="flex gap-2">
                                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"
                                     style={{animationDelay: "0ms"}}/>
                                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"
                                     style={{animationDelay: "150ms"}}/>
                                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"
                                     style={{animationDelay: "300ms"}}/>
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef}/>
            </div>

            {error && (
                <div
                    className="px-4 py-3 bg-destructive/10 border-t border-destructive/30 text-destructive text-sm font-medium backdrop-blur-md glass-effect">
                    {error}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="p-4 border-t border-primary/20 bg-gradient-to-t from-[#0f0a1a]/50 to-transparent backdrop-blur-xl"
            >
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        placeholder="Ask me anything..."
                        disabled={isLoading}
                        className="flex-1 px-4 py-2.5 bg-input/50 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary disabled:bg-muted/30 disabled:cursor-not-allowed text-foreground placeholder-muted-foreground transition-all duration-200 glass-effect backdrop-blur-sm"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !inputMessage.trim()}
                        className="px-4 py-2.5 bg-gradient-to-r from-primary/40 to-accent/40 text-primary border border-primary/40 rounded-lg hover:from-primary/60 hover:to-accent/60 hover:shadow-lg hover:shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 font-medium glass-effect hover:scale-105"
                    >
                        <Send className="w-4 h-4"/>
                        Send
                    </button>
                </div>
            </form>
        </div>
    )
}
