import {useCallback, useState} from "react"
import {createLobby} from "../../services/lobby/lobbyService.ts"
import type {LobbyResponse} from "../../model/lobby/lobbyResponse.ts";

interface UseCreateLobbyResult {
    createLobbyForGame: () => Promise<LobbyResponse | null>
    isLoading: boolean
    error: string | null
}

/**
 * Hook that wraps the lobby creation API call.
 * Usage:
 *   const { createLobbyForGame, isLoading, error } = useCreateLobby(game.gameId)
 */
export function useCreateLobby(gameId: string): UseCreateLobbyResult {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const createLobbyForGame = useCallback(async (): Promise<LobbyResponse | null> => {
        setIsLoading(true)
        setError(null)

        try {
            const lobby = await createLobby(gameId)
            return lobby
        } catch (err) {
            console.error("[useCreateLobby] Failed to create lobby", err)
            setError("Failed to create lobby")
            return null
        } finally {
            setIsLoading(false)
        }
    }, [gameId])

    return {
        createLobbyForGame,
        isLoading,
        error
    }
}
