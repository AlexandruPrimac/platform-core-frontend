import {api} from "./api"

export interface BasketItem {
    gameId: string
    name: string
    price: number
    iconUrl: string
}

export interface Basket {
    id: string
    items: BasketItem[]
    totalPrice: number
}

const API_BASE = "/api/store"

export async function createBasket(): Promise<Basket> {
    try {
        const response = await api.post(`${API_BASE}`)
        return response.data
    } catch (error) {
        console.error("Failed to create basket:", error)
        throw error
    }
}

export async function getBasket(basketId: string): Promise<Basket> {
    try {
        const response = await api.get(`${API_BASE}/${basketId}`)
        return response.data
    } catch (error) {
        console.error("Failed to fetch basket:", error)
        throw error
    }
}

export async function addItemToBasket(basketId: string, gameId: string): Promise<Basket> {
    try {
        const response = await api.post(`${API_BASE}/${basketId}/items`, {gameId})
        return response.data
    } catch (error) {
        console.error("Failed to add item to basket:", error)
        throw error
    }
}

export async function removeItemFromBasket(basketId: string, gameId: string): Promise<Basket> {
    try {
        const response = await api.delete(`${API_BASE}/${basketId}/items/${gameId}`)
        return response.data
    } catch (error) {
        console.error("Failed to remove item from basket:", error)
        throw error
    }
}

export async function clearBasket(basketId: string): Promise<void> {
    try {
        await api.delete(`${API_BASE}/${basketId}/items`)
    } catch (error) {
        console.error("Failed to clear basket:", error)
        throw error
    }
}
