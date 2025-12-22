import {keycloak} from "../../context/security/SecurityContextProvider.tsx";
import type {CreatePlayerRequest, Player, PlayerProfile} from "../../model/player/player.ts";
import {api} from "../api.ts";

const API_BASE = "/api/players";

/** Maps backend player response to frontend Player model */
export function mapPlayerResponse(data: any): PlayerProfile {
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

/** Gets the currently authenticated player's ID from Keycloak token */
export function getCurrentPlayerId(): string {
    if (!keycloak.authenticated) {
        throw new Error("User not authenticated");
    }
    const id = keycloak.tokenParsed?.sub;
    if (!id) {
        throw new Error("No player ID found in token");
    }
    return id;
}

/** Creates a new player profile */
export async function createPlayer(request: CreatePlayerRequest): Promise<Player> {
    if (!keycloak.token) throw new Error("User not authenticated");

    const response = await api.post(API_BASE, request, {
        headers: {Authorization: `Bearer ${keycloak.token}`},
    });

    return mapPlayerResponse(response.data);
}

/** Fetches player by ID */
export async function getPlayerById(id: string): Promise<Player> {
    const response = await api.get(`${API_BASE}/${id}`);
    return mapPlayerResponse(response.data);
}

/** Searches for players by name or discriminator */
export async function searchPlayers(query: string): Promise<Player[]> {
    if (!query || query.length < 2) return [];
    const response = await api.get(`${API_BASE}/search?query=${encodeURIComponent(query)}`);
    return response.data.map(mapPlayerResponse);
}

/**
 * Alternative player API with manual mapping
 */
export const playerApi = {
    /** Fetches player by ID with manual response mapping */
    getPlayerById: async (playerId: string): Promise<Player> => {
        const res = await api.get(`/api/players/${playerId}`)
        const backend = res.data

        const player: PlayerProfile = {
            id: backend.id,
            name: backend.playerInfoResponse.name,
            discriminator: backend.playerInfoResponse.discriminator,
            email: backend.playerInfoResponse.email,
            avatarUrl: backend.playerInfoResponse.avatarUrl,
            bio: backend.playerInfoResponse.bio,
            role: "PLAYER"
        }

        return player
    }
}