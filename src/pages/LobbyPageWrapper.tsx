import {useContext, useEffect, useState} from "react"
import {useParams} from "react-router-dom"
import {LobbyPage} from "./LobbyPage"
import {getLobbyById} from "../services/lobby/lobbyService.ts"
import type {LobbyResponse} from "../model/lobby/lobbyResponse.ts"
import {getCurrentPlayerId} from "../services/player/playerService.ts"
import SecurityContext from "../context/security/SecurityContext.ts"
import {usePlayerGame} from "../hooks/games/usePlayerGame.ts"
import type {Game} from "../model/games/game.ts"

export function LobbyPageWrapper() {
    const {lobbyId} = useParams<{ lobbyId: string }>()

    const {isInitialised, isAuthenticated} = useContext(SecurityContext)
    const currentPlayerId = getCurrentPlayerId()

    const [lobbyData, setLobbyData] = useState<LobbyResponse | null>(null)
    const [error, setError] = useState<string | null>(null)

    /* ───────────── FETCH LOBBY (HOOK SAFE) ───────────── */

    useEffect(() => {
        if (!lobbyId) return;

        const id = lobbyId; // <-- capture narrowed value

        async function fetchLobby() {
            try {
                setError(null);
                const lobby = await getLobbyById(id);
                setLobbyData(lobby);
            } catch (err) {
                console.error("Failed to fetch lobby:", err);
                setError("Failed to load lobby.");
            }
        }

        fetchLobby();
    }, [lobbyId]);


    /* ───────────── FETCH GAME (YOUR HOOK) ───────────── */

    const {
        data: game,
        isLoading: gameLoading,
        error: gameError,
    } = usePlayerGame(lobbyData?.gameId)

    /* ───────────── AUTH GUARDS (AFTER HOOKS) ───────────── */

    if (!isInitialised) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <p className="text-slate-300">Initializing…</p>
            </div>
        )
    }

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

    /* ───────────── LOADING / ERROR ───────────── */

    if (!lobbyData || gameLoading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <p className="text-slate-300">Loading lobby…</p>
            </div>
        )
    }

    if (error || gameError || !game) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <p className="text-red-400">
                    {error ?? gameError?.message ?? "Failed to load game"}
                </p>
            </div>
        )
    }

    /* ───────────── DERIVED DATA ───────────── */

    const isOwner = lobbyData.ownerPlayerId === currentPlayerId
    const inviteLink = `${window.location.origin}/lobby/${lobbyId}`
    const inviteCode =
        lobbyData.inviteCode ?? lobbyId!.substring(0, 6).toUpperCase()

    /* ───────────── RENDER ───────────── */

    return (
        <LobbyPage
            game={game as Game}
            initialInviteLink={inviteLink}
            initialInviteCode={inviteCode}
            isOwner={isOwner}
        />
    )
}
