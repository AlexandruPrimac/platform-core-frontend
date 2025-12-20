import {useCallback, useState} from 'react';
import type {ChatbotState, ChatMessage} from "../../model/chatbot/chatBot.ts";
import chatbotService from "../../services/chatbot/chatBotService.ts";


export const useChatbot = (gameId?: string | null) => {
    const [state, setState] = useState<ChatbotState>({
        messages: [],
        isLoading: false,
        error: null,
    });

    const addMessage = useCallback((role: 'user' | 'assistant', content: string) => {
        const newMessage: ChatMessage = {
            id: crypto.randomUUID(),
            role,
            content,
            timestamp: new Date(),
        };

        setState((prev) => ({
            ...prev,
            messages: [...prev.messages, newMessage],
        }));
    }, []);

    const sendMessage = useCallback(
        async (message: string) => {
            if (!message.trim()) return;

            // Add user message
            addMessage('user', message);

            // Set loading state
            setState((prev) => ({...prev, isLoading: true, error: null}));

            try {
                // Call chatbot API
                const response = await chatbotService.sendMessage(message, gameId);

                // Add assistant response
                addMessage('assistant', response.response);
            } catch (error) {
                const errorMessage = error instanceof Error ? error.message : 'Failed to get response';
                setState((prev) => ({...prev, error: errorMessage}));
            } finally {
                setState((prev) => ({...prev, isLoading: false}));
            }
        },
        [gameId, addMessage]
    );

    const clearMessages = useCallback(() => {
        setState({
            messages: [],
            isLoading: false,
            error: null,
        });
    }, []);

    return {
        messages: state.messages,
        isLoading: state.isLoading,
        error: state.error,
        sendMessage,
        clearMessages,
    };
};