import {keycloak} from "../context/SecurityContextProvider";
import type {CreatePlayerRequest, Player} from "../model/player";
import {api} from "./api";

const API_BASE = "/api/players";

function mapPlayerResponse(data: any): Player {
    return {
        id: data.id ?? "",
        name: data.name ?? "",
        discriminator: data.discriminator ?? "",
        email: data.email ?? "",
        avatarUrl: data.avatarUrl ?? "",
        bio: data.bio ?? "",
        role: data.role ?? "player",
    };
}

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

export async function createPlayer(request: CreatePlayerRequest): Promise<Player> {
    if (!keycloak.token) throw new Error("User not authenticated");

    const response = await api.post(API_BASE, request, {
        headers: {Authorization: `Bearer ${keycloak.token}`},
    });

    return mapPlayerResponse(response.data);
}

export const playerApi = {
    getPlayerById: async (playerId: string): Promise<Player> => {
        const res = await api.get(`/api/players/${playerId}`)

        const backend = res.data

        const player: Player = {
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
