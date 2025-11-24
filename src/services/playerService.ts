import {keycloak} from "../context/SecurityContextProvider";
import type {CreatePlayerRequest, Player} from "../model/player";
import {api} from "./api";

const API_BASE = "/api/players";

export function mapPlayerResponse(data: any): Player {
    const info = data.playerInfoResponse || data;

    return {
        id: data.id ?? "",
        name: info.name ?? "",
        discriminator: info.discriminator ?? "0000",
        email: info.email ?? "",
        avatarUrl: info.avatarUrl ?? "",
        bio: info.bio ?? "",
        role: "player",
    };
}

export async function createPlayer(request: CreatePlayerRequest): Promise<Player> {
    if (!keycloak.token) throw new Error("User not authenticated");

    const response = await api.post(API_BASE, request, {
        headers: {Authorization: `Bearer ${keycloak.token}`},
    });

    return mapPlayerResponse(response.data);
}

export async function getPlayerById(id: string): Promise<Player> {
    const response = await api.get(`${API_BASE}/${id}`);
    return mapPlayerResponse(response.data);
}

export async function searchPlayers(query: string): Promise<Player[]> {
    if (!query || query.length < 2) return [];
    const response = await api.get(`${API_BASE}/search?query=${encodeURIComponent(query)}`);
    return response.data.map(mapPlayerResponse);
}