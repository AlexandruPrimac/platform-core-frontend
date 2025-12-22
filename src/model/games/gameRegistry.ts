/**
 * Possible lifecycle states of a registered game
 */
export type GameStatus = "ACTIVE" | "DISABLED" | "MAINTENANCE"

/**
 * Game entity as stored in the game registry
 * Used by developers and administrators
 */
export interface Game {
    id: string
    developerId: string
    name: string
    description: string
    rules: string
    genre: string
    iconUrl: string
    price: number
    status: GameStatus
    inboundChannel: string
    outboundChannel: string
}

/**
 * Payload for registering a new game
 */
export interface RegisterGameRequest {
    name: string
    description: string
    rules: string
    genre: string
    iconUrl: string
    price: number
    inboundChannel: string
    outboundChannel: string
}

/**
 * Payload for updating a game's status
 */
export interface UpdateGameStatusRequest {
    status: GameStatus
}
