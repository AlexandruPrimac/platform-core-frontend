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

        const headers: Record<string, string> = {};
        if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

        const client = new Client({
            brokerURL: wsUrl,
            reconnectDelay: 5000,
            connectHeaders: headers,
            debug: (msg) => console.debug("[WS][Lobby]", msg),
        });

        client.onConnect = () => {
            setIsConnected(true);

            client.subscribe(`/topic/lobbies/${lobbyId}`, (message: IMessage) => {
                try {
                    const data = JSON.parse(message.body) as LobbyEvent;

                    setLobbyStatus(data.status);
                    setLobbyMode(data.lobbyMode);

                    if (data.aiDifficulty) setAiDifficulty(data.aiDifficulty);
                    if (data.opponentPlayerId) setOpponentJoined(true);
                    if (data.matchId) setMatchId(data.matchId);

                } catch {
                    console.error("Failed to parse lobby event:", message.body);
                }
            });
        };

        client.onStompError = () => setIsConnected(false);
        client.onWebSocketClose = () => setIsConnected(false);

        clientRef.current = client;
        client.activate();

        return () => {
            setIsConnected(false);
            void client.deactivate(); // FIX ESLint warning
            clientRef.current = null;
        };
    }, [lobbyId, currentPlayerId, accessToken]);


    useEffect(() => {
        const client = clientRef.current;
        if (!client || !client.connected || !matchId || !currentPlayerId) return;

        const topic = `/topic/game-sessions/${matchId}`;

        const subscription = client.subscribe(topic, (message: IMessage) => {
            try {
                const event = JSON.parse(message.body) as GameReadyEvent;

                if (event.type === "GAME_READY") {
                    const player = event.players.find(
                        (p) => p.playerId === currentPlayerId
                    );
                    if (player?.playerUrl) {
                        onGameStartedRef.current(player.playerUrl);
                    }
                }

            } catch {
                console.error("Failed to parse game session message:", message.body);
            }
        });

        return () => subscription.unsubscribe();
    }, [matchId, currentPlayerId]);


    const sendMessage = (msg: LobbyClientMessage) => {
        const client = clientRef.current;
        if (!client || !client.connected) return;

        const headers: Record<string, string> = {};
        if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

        client.publish({
            destination: `/app/lobbies/${lobbyId}`,
            body: JSON.stringify(msg),
            headers,
        });
    };

    const setLobbyModeOnServer = (mode: LobbyMode) => {
        if (mode === "UNDECIDED") return;
        sendMessage({ type: "SET_MODE", payload: { lobbyId, mode } });
        setLobbyMode(mode);
    };

    const setAiDifficultyOnServer = (difficulty: Difficulty) => {
        sendMessage({ type: "SET_AI_DIFFICULTY", payload: { lobbyId, aiDifficulty: difficulty } });
        setAiDifficulty(difficulty);
    };

    const startGameOnServer = () =>
        sendMessage({ type: "START_GAME", payload: { lobbyId } });

    const joinLobbyOnServer = () =>
        sendMessage({ type: "JOIN_LOBBY", payload: { lobbyId } });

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
