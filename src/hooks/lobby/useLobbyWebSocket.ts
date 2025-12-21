import {useEffect, useRef, useState} from "react"
import {Client, type IMessage} from "@stomp/stompjs"
import type {Difficulty, GameReadyEvent, LobbyEvent, LobbyMode, LobbyStatus,} from "../../model/lobby/lobby.ts"

/**
 * Arguments required to initialize the lobby WebSocket connection
 */
interface UseLobbyWebSocketArgs {
    lobbyId: string
    currentPlayerId: string | null
    accessToken?: string
    onGameStarted: (redirectUrl: string) => void
}

/**
 * Public API exposed by the lobby WebSocket hook
 */
interface UseLobbyWebSocketResult {
    isConnected: boolean
    lobbyStatus: LobbyStatus | null
    lobbyMode: LobbyMode
    aiDifficulty: Difficulty | null
    opponentJoined: boolean
    setLobbyModeOnServer: (mode: LobbyMode) => void
    setAiDifficultyOnServer: (difficulty: Difficulty) => void
    startGameOnServer: () => void
    joinLobbyOnServer: () => void
}

/**
 * Message format sent from client → lobby WebSocket
 */
interface LobbyClientMessage {
    type:
        | "SET_MODE"
        | "SET_AI_DIFFICULTY"
        | "START_GAME"
        | "JOIN_LOBBY"
    payload: {
        lobbyId: string
        mode?: LobbyMode
        aiDifficulty?: Difficulty
    }
}

/**
 * Hook responsible for:
 * - Connecting to the lobby WebSocket
 * - Syncing lobby state (mode, status, opponent)
 * - Handling game start events and redirects
 */
export function useLobbyWebSocket({
                                      lobbyId,
                                      currentPlayerId,
                                      accessToken,
                                      onGameStarted,
                                  }: UseLobbyWebSocketArgs): UseLobbyWebSocketResult {
    // STOMP client reference (persistent across renders)
    const clientRef = useRef<Client | null>(null)

    // Connection & lobby state
    const [isConnected, setIsConnected] = useState(false)
    const [lobbyStatus, setLobbyStatus] =
        useState<LobbyStatus | null>(null)
    const [lobbyMode, setLobbyMode] =
        useState<LobbyMode>("UNDECIDED")
    const [aiDifficulty, setAiDifficulty] =
        useState<Difficulty | null>(null)
    const [opponentJoined, setOpponentJoined] =
        useState(false)
    const [matchId, setMatchId] =
        useState<string | null>(null)

    /**
     * Keep latest onGameStarted callback without re-subscribing
     */
    const onGameStartedRef = useRef(onGameStarted)
    useEffect(() => {
        onGameStartedRef.current = onGameStarted
    }, [onGameStarted])

    /**
     * Initialize lobby WebSocket connection
     */
    useEffect(() => {
        if (!lobbyId || !currentPlayerId) return

        const wsUrl = import.meta.env.VITE_WS_URL
        if (!wsUrl) {
            console.error("VITE_WS_URL missing!")
            return
        }

        const connectHeaders: Record<string, string> = {}
        if (accessToken) {
            connectHeaders.Authorization = `Bearer ${accessToken}`
        }

        const client = new Client({
            brokerURL: wsUrl,
            reconnectDelay: 5000,
            connectHeaders,
            debug: (msg) =>
                console.debug("[WS][Lobby]", msg),
        })

        client.onConnect = () => {
            setIsConnected(true)

            const topic = `/topic/lobbies/${lobbyId}`

            // Subscribe to lobby events
            client.subscribe(topic, (message: IMessage) => {
                try {
                    const data = JSON.parse(
                        message.body
                    ) as LobbyEvent

                    setLobbyStatus(data.status)
                    setLobbyMode(data.lobbyMode)

                    // Sync AI difficulty
                    if (
                        data.aiDifficulty &&
                        data.aiDifficulty !== "NON"
                    ) {
                        setAiDifficulty(data.aiDifficulty)
                    }

                    if (data.opponentPlayerId) {
                        setOpponentJoined(true)
                    }

                    // Capture match ID when game starts
                    if (data.matchId) {
                        setMatchId(data.matchId)
                    }
                } catch {
                    console.error(
                        "Invalid lobby message:",
                        message.body
                    )
                }
            })
        }

        client.onStompError = () => {
            setIsConnected(false)
        }

        client.onWebSocketClose = () => {
            setIsConnected(false)
        }

        clientRef.current = client
        client.activate()

        return () => {
            setIsConnected(false)
            client.deactivate()
            clientRef.current = null
        }
    }, [lobbyId, currentPlayerId, accessToken])

    /**
     * Subscribe to game-session events once matchId is known
     */
    useEffect(() => {
        const client = clientRef.current
        if (
            !client ||
            !client.connected ||
            !matchId ||
            !currentPlayerId
        )
            return

        const topic = `/topic/game-sessions/${matchId}`

        const subscription = client.subscribe(
            topic,
            (message: IMessage) => {
                try {
                    const event = JSON.parse(
                        message.body
                    ) as GameReadyEvent

                    if (event.type === "GAME_READY") {
                        const playerData =
                            event.players.find(
                                (p) =>
                                    p.playerId ===
                                    currentPlayerId
                            )

                        if (playerData?.playerUrl) {
                            onGameStartedRef.current(
                                playerData.playerUrl
                            )
                        }
                    }
                } catch (err) {
                    console.error(
                        "Invalid game session message",
                        err
                    )
                }
            }
        )

        return () => subscription.unsubscribe()
    }, [matchId, currentPlayerId])

    /**
     * Send a message to the lobby WebSocket
     */
    const sendMessage = (msg: LobbyClientMessage) => {
        const client = clientRef.current
        if (!client || !client.connected) return

        const headers: Record<string, string> = {}
        if (accessToken) {
            headers.Authorization = `Bearer ${accessToken}`
        }

        client.publish({
            destination: `/app/lobbies/${lobbyId}`,
            body: JSON.stringify(msg),
            headers,
        })
    }

    /**
     * Public API functions
     */
    const setLobbyModeOnServer = (mode: LobbyMode) => {
        if (mode === "UNDECIDED") return

        sendMessage({
            type: "SET_MODE",
            payload: {lobbyId, mode},
        })

        setLobbyMode(mode)
    }

    const setAiDifficultyOnServer = (
        difficulty: Difficulty
    ) => {
        sendMessage({
            type: "SET_AI_DIFFICULTY",
            payload: {lobbyId, aiDifficulty: difficulty},
        })

        setAiDifficulty(difficulty)
    }

    const startGameOnServer = () => {
        sendMessage({
            type: "START_GAME",
            payload: {lobbyId},
        })
    }

    const joinLobbyOnServer = () => {
        sendMessage({
            type: "JOIN_LOBBY",
            payload: {lobbyId},
        })
    }

    return {
        isConnected,
        lobbyStatus,
        lobbyMode,
        aiDifficulty,
        opponentJoined,
        setLobbyModeOnServer,
        setAiDifficultyOnServer,
        startGameOnServer,
        joinLobbyOnServer,
    }
}
