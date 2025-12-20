import {api} from "../api.ts";
import type {Game, GameStatus, RegisterGameRequest, UpdateGameStatusRequest} from "../../model/games/gameRegistry.ts";

const API_BASE = "/api/game-registry";

export async function registerGame(data: RegisterGameRequest): Promise<Game> {
    const response = await api.post<Game>(`${API_BASE}/games`, data);
    return response.data;
}

export async function getMyGames(): Promise<Game[]> {
    const response = await api.get<Game[]>(`${API_BASE}/my-games`);
    return response.data;
}

export async function getAllGames(): Promise<Game[]> {
    const response = await api.get<Game[]>(`${API_BASE}/games`);
    return response.data;
}

export async function getActiveGames(): Promise<Game[]> {
    const response = await api.get<Game[]>(`${API_BASE}/active`);
    return response.data;
}

export async function updateGameStatus(gameId: string, status: GameStatus): Promise<Game> {
    const payload: UpdateGameStatusRequest = {status};
    const response = await api.put<Game>(`${API_BASE}/games/${gameId}/status`, payload);
    return response.data;
}