import {chatbotApi} from "../api.ts";
import type {ChatRequest, ChatResponse} from "../../model/chatbot/chatBot.ts";

class ChatbotService {
    /**
     * Send a message to the chatbot
     */
    async sendMessage(message: string, gameId?: string | null): Promise<ChatResponse> {
        const payload: ChatRequest = {
            message,
            game_id: gameId,
        };

        const response = await chatbotApi.post<ChatResponse>('/chat', payload);
        return response.data;
    }
}

export const chatbotService = new ChatbotService();
export default chatbotService;