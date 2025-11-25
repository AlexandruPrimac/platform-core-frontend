import {api} from "./api"

export interface StoreGame {
    id: string
    developerId: string
    name: string
    description: string
    rules: string
    iconUrl: string
    price: number
    genre: string
}

const API_BASE = "/api/store"

export async function fetchCatalogGames(): Promise<StoreGame[]> {
    try {
        const response = await api.get(`${API_BASE}/games`)
        return Array.isArray(response.data) ? response.data : response.data.games
    } catch (error) {
        console.error("Failed to fetch catalog games:", error)
        throw error
    }
}

export async function fetchGameFromCatalog(gameId: string): Promise<StoreGame> {
    try {
        const response = await api.get(`${API_BASE}/games/${gameId}`)
        return response.data
    } catch (error) {
        console.error("Failed to fetch game from catalog:", error)
        throw error
    }
}