/**
 * Request payload sent to the chatbot API
 */
export interface ChatRequest {
    message: string
    game_id?: string | null
}

/**
 * Response returned by the chatbot API
 */
export interface ChatResponse {
    response: string
}

/**
 * Single chat message displayed in the chatbot UI
 */
export interface ChatMessage {
    id: string
    role: "user" | "assistant"
    content: string
    timestamp: Date
}

/**
 * Global chatbot UI state
 */
export interface ChatbotState {
    messages: ChatMessage[]
    isLoading: boolean
    error: string | null
}
