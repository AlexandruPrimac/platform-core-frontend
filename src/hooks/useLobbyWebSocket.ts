import { useEffect, useRef, useState } from "react";
import { Client, type IMessage } from "@stomp/stompjs";
import type { LobbyEvent, LobbyMode, LobbyStatus } from "../model/lobby";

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
    opponentJoined: boolean;
    setLobbyModeOnServer: (mode: LobbyMode) => void;
    startGameOnServer: () => void;
    joinLobbyOnServer: () => void;
}

interface LobbyClientMessage {
    type: "SET_MODE" | "START_GAME" | "JOIN_LOBBY";
    payload: {
        lobbyId: string;
        mode?: LobbyMode;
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
    const [opponentJoined, setOpponentJoined] = useState(false);

    // Keep callback fresh
    const onGameStartedRef = useRef(onGameStarted);
    useEffect(() => {
        onGameStartedRef.current = onGameStarted;
    }, [onGameStarted]);

    useEffect(() => {
        if (!lobbyId || !currentPlayerId) return;

        const wsUrl = import.meta.env.VITE_WS_URL;
        if (!wsUrl) {
            console.error("VITE_WS_URL missing!");
            return;
        }

        const connectHeaders: Record<string, string> = {};
        if (accessToken) {
            connectHeaders.Authorization = `Bearer ${accessToken}`;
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
            console.debug("[WS][Lobby] Subscribing to", topic);

            client.subscribe(topic, (message: IMessage) => {
                try {
                    const data = JSON.parse(message.body) as LobbyEvent;

                    setLobbyStatus(data.status);
                    setLobbyMode(data.lobbyMode);

                    if (data.opponentPlayerId) {
                        setOpponentJoined(true);
                    }

                    // @ts-ignore
                    if (data.status === "STARTED") {
                        const redirect =
                            data.ownerPlayerId === currentPlayerId
                                ? data.redirectUrlForOwner
                                : data.redirectUrlForOpponent;

                        if (redirect) {
                            onGameStartedRef.current(redirect);
                        }
                    }
                } catch (err) {
                    console.error("[WS][Lobby] Failed to parse message", err);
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
        opponentJoined,
        setLobbyModeOnServer,
        startGameOnServer,
        joinLobbyOnServer,
    };
}