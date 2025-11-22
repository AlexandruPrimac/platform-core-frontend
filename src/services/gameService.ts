import axios from "axios"
import {keycloak} from "../context/SecurityContextProvider"
import type {Game} from "../model/game.ts";

const API_BASE = "http://localhost:8080/api/players"
const PLAYER_ID = "c6e32183-8086-4a18-93fa-efc19402798d"

function getAuthHeaders() {
    return {
        Authorization: `Bearer ${keycloak.token}`,
        Accept: "application/json",
    }
}

export async function fetchPlayerGames(): Promise<Game[]> {
    try {
        const response = await axios.get(`${API_BASE}/${PLAYER_ID}/games`, {
            headers: getAuthHeaders(),
        })
        return response.data.games
    } catch (error) {
        console.error("Failed to fetch games:", error)
        throw error
    }
}

export async function fetchGameDetails(gameId: string): Promise<Game> {
    try {
        const response = await axios.get(`${API_BASE}/${PLAYER_ID}/games/${gameId}`, {
            headers: getAuthHeaders(),
        })
        return response.data
    } catch (error) {
        console.error("Failed to fetch game details:", error)
        throw error
    }
}

export async function toggleGameFavourite(gameId: string, favourite: boolean): Promise<Game> {
    try {
        const response = await axios.patch(
            `${API_BASE}/${PLAYER_ID}/games/${gameId}`,
            {favourite},
            {headers: getAuthHeaders()},
        )
        return response.data
    } catch (error) {
        console.error("Failed to update game favourite:", error)
        throw error
    }
}
