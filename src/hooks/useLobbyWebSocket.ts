import { useEffect, useRef, useState } from "react";
import { Client, type IMessage } from "@stomp/stompjs";
import type { LobbyEvent, LobbyMode, LobbyStatus, GameReadyEvent, Difficulty } from "../model/lobby";

interface UseLobbyWebSocketArgs {
    lobbyId: string;
    currentPlayerId: string | null;
    accessToken?: string;
    onGameStarted: (redirectUrl: string) => void;
}

interface UseLobbyWebSocketResult {
    isConnected: boolean;
    lobbyStatus: LobbyStatus | null;
    lobbyMode: LobbyMode;
    aiDifficulty: Difficulty | null;
    opponentJoined: boolean;
    setLobbyModeOnServer: (mode: LobbyMode) => void;
    setAiDifficultyOnServer: (difficulty: Difficulty) => void;
    startGameOnServer: () => void;
    joinLobbyOnServer: () => void;
}

interface LobbyClientMessage {
    type: "SET_MODE" | "SET_AI_DIFFICULTY" | "START_GAME" | "JOIN_LOBBY";
    payload: {
        lobbyId: string;
        mode?: LobbyMode;
        aiDifficulty?: Difficulty;
    };
}

export function useLobbyWebSocket({
                                      lobbyId,
                                      currentPlayerId,
                                      accessToken,
                                      onGameStarted,
                                  }: UseLobbyWebSocketArgs): UseLobbyWebSocketResult {
    const clientRef = useRef<Client | null>(null);

    const [isConnected, setIsConnected] = useState(false);
    const [lobbyStatus, setLobbyStatus] = useState<LobbyStatus | null>(null);
    const [lobbyMode, setLobbyMode] = useState<LobbyMode>("UNDECIDED");
    const [aiDifficulty, setAiDifficulty] = useState<Difficulty | null>(null);
    const [opponentJoined, setOpponentJoined] = useState(false);
    const [matchId, setMatchId] = useState<string | null>(null);

    // Keep callback fresh
    const onGameStartedRef = useRef(onGameStarted);
    useEffect(() => {
        onGameStartedRef.current = onGameStarted;
    }, [onGameStarted]);

    useEffect(() => {
        console.log("[WS][Lobby] Initializing WebSocket connection...");
        console.log("   - lobbyId:", lobbyId);
        console.log("   - currentPlayerId:", currentPlayerId);

        if (!lobbyId || !currentPlayerId) {
            console.log("[WS][Lobby] Missing lobbyId or currentPlayerId, skipping connection");
            return;
        }

        const wsUrl = import.meta.env.VITE_WS_URL;
        console.log("   - WebSocket URL:", wsUrl);

        if (!wsUrl) {
            console.error("VITE_WS_URL missing!");
            return;
        }

        const connectHeaders: Record<string, string> = {};
        if (accessToken) {
            connectHeaders.Authorization = `Bearer ${accessToken}`;
            console.log("   - Auth token present:", accessToken.substring(0, 20) + "...");
        } else {
            console.log("   - No auth token");
        }

        const client = new Client({
            brokerURL: wsUrl,
            reconnectDelay: 5000,
            connectHeaders,
            debug: (msg) => console.debug("[WS][Lobby]", msg),
        });
        

        client.onConnect = () => {
            setIsConnected(true);

            const topic = `/topic/lobbies/${lobbyId}`;

            client.subscribe(topic, (message: IMessage) => {
                try {
                    const data = JSON.parse(message.body) as LobbyEvent;

                    setLobbyStatus(data.status);
                    setLobbyMode(data.lobbyMode);

                    // Update AI difficulty from server
                    // @ts-ignore
                    if (data.aiDifficulty && data.aiDifficulty !== "NON") {
                        setAiDifficulty(data.aiDifficulty);
                    }

                    if (data.opponentPlayerId) {
                        setOpponentJoined(true);
                    }

                    // Capture matchId when game is starting
                    if (data.matchId) {
                        setMatchId(data.matchId);
                    } else {
                    }
                } catch (err) {
                    console.error("Raw message:", message.body);
                }
            });

        };

        client.onStompError = (frame) => {
            setIsConnected(false);
            console.error("[WS][Lobby] STOMP error:", frame.headers["message"]);
        };

        client.onWebSocketClose = () => {
            setIsConnected(false);
            console.warn("[WS][Lobby] WebSocket closed");
        };

        clientRef.current = client;
        client.activate();

        return () => {
            setIsConnected(false);
            client.deactivate();
            clientRef.current = null;
        };
    }, [lobbyId, currentPlayerId, accessToken]);

    // Log matchId changes
    useEffect(() => {
        console.log("[WS][GameSession] matchId state changed:", matchId);
    }, [matchId]);

    // Subscribe to game session topic when matchId is available
    useEffect(() => {
        console.log("🔄 [WS][GameSession] Effect triggered - checking conditions...");
        console.log("   - Client exists:", !!clientRef.current);
        console.log("   - Client connected:", clientRef.current?.connected);
        console.log("   - matchId:", matchId);
        console.log("   - currentPlayerId:", currentPlayerId);

        const client = clientRef.current;
        if (!client) {
            console.log("[WS][GameSession] No client available");
            return;
        }
        if (!client.connected) {
            console.log("[WS][GameSession] Client not connected");
            return;
        }
        if (!matchId) {
            console.log("[WS][GameSession] No matchId yet - waiting...");
            return;
        }
        if (!currentPlayerId) {
            console.log("[WS][GameSession] No currentPlayerId");
            return;
        }

        const gameSessionTopic = `/topic/game-sessions/${matchId}`;
        console.log("[WS][GameSession] All conditions met! Subscribing to:", gameSessionTopic);

        const subscription = client.subscribe(gameSessionTopic, (message: IMessage) => {
            console.log("📨 [WS][GameSession] Received message:", message.body);
            try {
                const event = JSON.parse(message.body) as GameReadyEvent;
                console.log("[WS][GameSession] Parsed event:", event);
                console.log("   - Event type:", event.type);
                console.log("   - Players:", event.players);

                if (event.type === "GAME_READY") {
                    console.log("🎮 [WS][GameSession] Processing GAME_READY event");

                    // Find the player URL for the current player
                    const playerData = event.players.find(
                        (p) => p.playerId === currentPlayerId
                    );

                    console.log("🔍 [WS][GameSession] Looking for player:", currentPlayerId);
                    console.log("   - Found player data:", playerData);

                    if (playerData?.playerUrl) {
                        console.log("[WS][GameSession] Redirecting to:", playerData.playerUrl);
                        onGameStartedRef.current(playerData.playerUrl);
                    } else {
                        console.error("[WS][GameSession] No playerUrl found for current player");
                        console.error("   - Current player ID:", currentPlayerId);
                        console.error("   - Available players:", event.players);
                    }
                }
            } catch (err) {
                console.error("[WS][GameSession] Failed to parse message:", err);
                console.error("Raw message:", message.body);
            }
        });

        console.log("[WS][GameSession] Subscription successful!");

        return () => {
            console.log("[WS][GameSession] Unsubscribing from", gameSessionTopic);
            subscription.unsubscribe();
        };
    }, [matchId, currentPlayerId]);

    // ---- Send Functions ----

    const sendMessage = (msg: LobbyClientMessage) => {
        const client = clientRef.current;
        if (!client || !client.connected) {
            console.warn("[WS][Lobby] Cannot send message - client not connected");
            return;
        }

        // Include Authorization header in EACH message sent
        const headers: Record<string, string> = {};
        if (accessToken) {
            headers.Authorization = `Bearer ${accessToken}`;
            console.debug("[WS][Lobby] Sending message with auth token:", accessToken.substring(0, 20) + "...");
        } else {
            console.warn("[WS][Lobby] No access token available when sending message!");
        }

        console.debug("[WS][Lobby] Publishing to:", `/app/lobbies/${lobbyId}`, "with headers:", headers);

        client.publish({
            destination: `/app/lobbies/${lobbyId}`,
            body: JSON.stringify(msg),
            headers,
        });
    };

    const setLobbyModeOnServer = (mode: LobbyMode) => {
        if (mode === "UNDECIDED") return;

        sendMessage({
            type: "SET_MODE",
            payload: {
                lobbyId,
                mode,
            },
        });

        setLobbyMode(mode); // optimistic
    };

    const setAiDifficultyOnServer = (difficulty: Difficulty) => {
        sendMessage({
            type: "SET_AI_DIFFICULTY",
            payload: {
                lobbyId,
                aiDifficulty: difficulty,
            },
        });

        setAiDifficulty(difficulty); // optimistic
    };

    const startGameOnServer = () => {
        sendMessage({
            type: "START_GAME",
            payload: { lobbyId },
        });
    };

    const joinLobbyOnServer = () => {
        console.debug("[WS][Lobby] Joining lobby", lobbyId);
        sendMessage({
            type: "JOIN_LOBBY",
            payload: { lobbyId },
        });
    };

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
    };
}