import { useEffect, useRef, useState } from "react";
import { Client, type IMessage } from "@stomp/stompjs";
import type {
    LobbyEvent,
    LobbyMode,
    LobbyStatus,
    Difficulty
} from "../model/lobby";
import { showAchievementToast } from "../components/achievementsPage/AchievementUnlockToast";
import type { Achievement } from "../model/achievement";

interface GameReadyPlayer {
    playerId: string;
    playerUrl: string;
}

interface GameReadyEvent {
    type: "GAME_READY";
    players: GameReadyPlayer[];
}

interface GameEndedEvent {
    type: "GAME_ENDED";
    achievements?: Achievement[];
}

type GameSessionEvent = GameReadyEvent | GameEndedEvent;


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
    unlockedAchievements: Achievement[];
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
                                      onGameStarted
                                  }: UseLobbyWebSocketArgs): UseLobbyWebSocketResult {
    const clientRef = useRef<Client | null>(null);

    const [isConnected, setIsConnected] = useState(false);
    const [lobbyStatus, setLobbyStatus] = useState<LobbyStatus | null>(null);
    const [lobbyMode, setLobbyMode] = useState<LobbyMode>("UNDECIDED");
    const [aiDifficulty, setAiDifficulty] = useState<Difficulty | null>(null);
    const [opponentJoined, setOpponentJoined] = useState(false);
    const [matchId, setMatchId] = useState<string | null>(null);

    const [unlockedAchievements, setUnlockedAchievements] = useState<Achievement[]>([]);

    const onGameStartedRef = useRef(onGameStarted);
    useEffect(() => {
        onGameStartedRef.current = onGameStarted;
    }, [onGameStarted]);

    useEffect(() => {
        if (!lobbyId || !currentPlayerId) return;

        const wsUrl = import.meta.env.VITE_WS_URL;
        if (!wsUrl) {
            console.error("Missing VITE_WS_URL");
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
                let data: LobbyEvent;
                try {
                    data = JSON.parse(message.body);
                } catch {
                    console.error("Failed to parse LobbyEvent:", message.body);
                    return;
                }

                setLobbyStatus(data.status);
                setLobbyMode(data.lobbyMode);

                // FIX: remove invalid "NON" check
                if (data.aiDifficulty) {
                    setAiDifficulty(data.aiDifficulty);
                }

                if (data.opponentPlayerId) {
                    setOpponentJoined(true);
                }

                if (data.matchId) {
                    setMatchId(data.matchId);
                }
            });
        };

        client.onStompError = () => setIsConnected(false);
        client.onWebSocketClose = () => setIsConnected(false);

        clientRef.current = client;
        client.activate();

        return () => {
            setIsConnected(false);
            client.deactivate();
            clientRef.current = null;
        };
    }, [lobbyId, currentPlayerId, accessToken]);


    useEffect(() => {
        const client = clientRef.current;
        if (!client || !client.connected || !matchId || !currentPlayerId) return;

        const subscription = client.subscribe(
            `/topic/game-sessions/${matchId}`,
            (message: IMessage) => {
                let event: GameSessionEvent;

                try {
                    event = JSON.parse(message.body);
                } catch {
                    console.error("[WS] Error parsing game session message:", message.body);
                    return;
                }

                // GAME READY → redirect player
                if (event.type === "GAME_READY") {
                    const player = event.players.find(
                        (p) => p.playerId === currentPlayerId
                    );
                    if (player) {
                        onGameStartedRef.current(player.playerUrl);
                    }
                }

                // GAME ENDED → achievements
                if (event.type === "GAME_ENDED") {
                    if (Array.isArray(event.achievements)) {

                        setUnlockedAchievements(event.achievements);

                        event.achievements.forEach((achievement) => {
                            try {
                                showAchievementToast(achievement);
                            } catch (err) {
                                console.error("Toast error:", err);
                            }
                        });
                    }
                }
            }
        );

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
        unlockedAchievements,
        setLobbyModeOnServer,
        setAiDifficultyOnServer,
        startGameOnServer,
        joinLobbyOnServer,
    };
}
