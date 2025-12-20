import {chatbotApi} from "../api.ts";
import type {
    ChatRequest,
    ChatResponse,
    GamesListResponse,
    HealthResponse,
    ModelsResponse
} from "../../model/chatbot/chatBot.ts";
import type {Game} from "../../model/games/game.ts";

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

    /**
     * Get all available games
     */
    async getGames(): Promise<GamesListResponse> {
        const response = await chatbotApi.get<GamesListResponse>('/games');
        return response.data;
    }

    /**
     * Get a specific game by ID
     */
    async getGameById(gameId: string): Promise<Game> {
        const response = await chatbotApi.get<Game>(`/games/${gameId}`);
        return response.data;
    }

    /**
     * Check chatbot health status
     */
    async checkHealth(): Promise<HealthResponse> {
        const response = await chatbotApi.get<HealthResponse>('/health');
        return response.data;
    }

    /**
     * List available Ollama models
     */
    async getModels(): Promise<ModelsResponse> {
        const response = await chatbotApi.get<ModelsResponse>('/models');
        return response.data;
    }
}

export const chatbotService = new ChatbotService();
export default chatbotService;