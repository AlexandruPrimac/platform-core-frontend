export type GameStatus = "ACTIVE" | "DISABLED" | "MAINTENANCE";

export interface Game {
    id: string;
    developerId: string;
    name: string;
    description: string;
    rules: string;
    genre: string;
    iconUrl: string;
    price: number;
    status: GameStatus;
    inboundChannel: string;
    outboundChannel: string;
}

export interface RegisterGameRequest {
    name: string;
    description: string;
    rules: string;
    genre: string;
    iconUrl: string;
    price: number;
    inboundChannel: string;
    outboundChannel: string;
}

export interface UpdateGameStatusRequest {
    status: GameStatus;
}