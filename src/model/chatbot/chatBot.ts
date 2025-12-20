// Chatbot API Types

import type {Game} from "../games/game.ts";

export interface ChatRequest {
    message: string;
    game_id?: string | null;
}

export interface ChatResponse {
    response: string;
}

export interface HealthResponse {
    status: string;
    backend_url: string;
    ollama_url: string;
    ollama_available: boolean;
}

export interface GamesListResponse {
    games: Game[];
    count: number;
}

export interface ModelsResponse {
    models: string[];
    current_model: string;
    count: number;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

export interface ChatbotState {
    messages: ChatMessage[];
    isLoading: boolean;
    error: string | null;
}