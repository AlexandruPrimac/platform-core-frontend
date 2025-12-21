import {useContext, useEffect, useState} from "react"
import {useParams} from "react-router-dom"

import {LobbyPage} from "./LobbyPage"

import {getLobbyById} from "../services/lobby/lobbyService.ts"
import {getCurrentPlayerId} from "../services/player/playerService.ts"

import SecurityContext from "../context/security/SecurityContext.ts"

import {usePlayerGame} from "../hooks/games/usePlayerGame.ts"

import type {LobbyResponse} from "../model/lobby/lobbyResponse.ts"
import type {Game} from "../model/games/game.ts"

/**
 * LobbyPageWrapper
 *
 * Responsibilities:
 * - Fetch lobby metadata by lobby ID
 * - Fetch associated game data
 * - Handle authentication and initialization guards
 * - Derive ownership and invite information
 * - Pass fully prepared data to LobbyPage
 *
 * This component exists to keep LobbyPage focused purely on
 * lobby flow and UI orchestration.
 */
export function LobbyPageWrapper() {
    // Lobby ID from route params
    const {lobbyId} = useParams<{ lobbyId: string }>()

    // Auth state from security context
    const {isInitialised, isAuthenticated} = useContext(SecurityContext)

    // Current player identifier (used to determine lobby ownership)
    const currentPlayerId = getCurrentPlayerId()

    // Lobby metadata fetched from backend
    const [lobbyData, setLobbyData] = useState<LobbyResponse | null>(null)

    // Error state for lobby fetch
    const [error, setError] = useState<string | null>(null)

    // FETCH LOBBY (SIDE EFFECT)

    /**
     * Fetch lobby details once lobby ID is available.
     * This is done outside of custom hooks to keep hooks order safe.
     */
    useEffect(() => {
        if (!lobbyId) return

        // Capture narrowed value for async usage
        const id = lobbyId

        async function fetchLobby() {
            try {
                setError(null)
                const lobby = await getLobbyById(id)
                setLobbyData(lobby)
            } catch (err) {
                console.error("Failed to fetch lobby:", err)
                setError("Failed to load lobby.")
            }
        }

        fetchLobby()
    }, [lobbyId])

    // FETCH GAME (CUSTOM HOOK)

    /**
     * Fetch game associated with the lobby.
     * Hook is always called, but internally handles undefined gameId.
     */
    const {
        data: game,
        isLoading: gameLoading,
        error: gameError,
    } = usePlayerGame(lobbyData?.gameId)

    // AUTH & INIT GUARDS

    /**
     * Wait for security context initialization
     */
    if (!isInitialised) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <p className="text-slate-300">Initializing…</p>
            </div>
        )
    }

    /**
     * Redirect unauthenticated users to login
     */
    if (!isAuthenticated()) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <button
                    onClick={() => (window.location.href = "/login")}
                    className="px-6 py-3 bg-blue-600 rounded-lg text-white"
                >
                    Login
                </button>
            </div>
        )
    }

    /**
     * Loading state while lobby or game data is being fetched
     */
    if (!lobbyData || gameLoading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <p className="text-slate-300">Loading lobby…</p>
            </div>
        )
    }

    /**
     * Error state for failed lobby or game fetch
     */
    if (error || gameError || !game) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <p className="text-red-400">
                    {error ?? gameError?.message ?? "Failed to load game"}
                </p>
            </div>
        )
    }

    // Determine whether the current player owns the lobby
    const isOwner = lobbyData.ownerPlayerId === currentPlayerId

    // Construct invite link and invite code
    const inviteLink = `${window.location.origin}/lobby/${lobbyId}`
    const inviteCode =
        lobbyData.inviteCode ?? lobbyId!.substring(0, 6).toUpperCase()

    return (
        <LobbyPage
            game={game as Game}
            initialInviteLink={inviteLink}
            initialInviteCode={inviteCode}
            isOwner={isOwner}
        />
    )
}
