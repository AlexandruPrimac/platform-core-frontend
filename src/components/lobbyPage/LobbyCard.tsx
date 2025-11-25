import { useEffect, useState } from "react";
import InitialSearchState from "./InitialSearchState.tsx";
import SearchingState from "./SearchingState.tsx";
import MatchFoundState from "./MatchFoundState.tsx";
import AIPlayCard from "./PlayAICard.tsx";
import { toast } from "sonner";
import { api } from "../../services/api.ts";

type LobbyMode = "MULTIPLAYER" | "AI";

interface LobbyCardProps {
    lobbyId: string;
    isSearching: boolean;
    setIsSearching: React.Dispatch<React.SetStateAction<boolean>>;
    playerFound: boolean;
    setPlayerFound: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function LobbyCard({
                                      lobbyId,
                                      isSearching,
                                      setIsSearching,
                                      playerFound,
                                      setPlayerFound
                                  }: LobbyCardProps) {
    const [matchTimer, setMatchTimer] = useState(0);
    const [mode, setMode] = useState<LobbyMode>("MULTIPLAYER");
    const [isUpdatingMode, setIsUpdatingMode] = useState(false);

    useEffect(() => {
        if (isSearching && !playerFound && mode === "MULTIPLAYER") {
            const timer = setTimeout(() => {
                setPlayerFound(true);
                setMatchTimer(0);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [isSearching, playerFound, setPlayerFound, mode]);

    useEffect(() => {
        if (isSearching && !playerFound && mode === "MULTIPLAYER") {
            const interval = setInterval(() => {
                setMatchTimer((prev) => prev + 1);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [isSearching, playerFound, mode]);

    const handleSearch = () => {
        if (mode !== "MULTIPLAYER") {
            toast.info("Switch to multiplayer mode to search for opponents.");
            return;
        }
        setIsSearching(true);
        setPlayerFound(false);
        setMatchTimer(0);
    };

    const handleJoinWithCode = (code: string) => {
        if (!code) return;

        if (mode !== "MULTIPLAYER") {
            toast.info("Switch to multiplayer mode to join a friend's lobby.");
            return;
        }

        // TODO: Replace with real join-by-code endpoint
        // For now we keep the fake behavior
        // eslint-disable-next-line no-console
        console.log("Joining lobby with code:", code);
        toast.info(`Connecting to lobby: ${code}...`);

        setIsSearching(true);
        setTimeout(() => {
            setPlayerFound(true);
            toast.success("Connected to friend's lobby!");
        }, 1500);
    };

    const handleCancel = () => {
        setIsSearching(false);
        setPlayerFound(false);
        setMatchTimer(0);
    };

    async function updateLobbyMode(newMode: LobbyMode) {
        try {
            setIsUpdatingMode(true);
            await api.post(`/api/lobbies/${lobbyId}/mode`, { mode: newMode });

            setMode(newMode);

            if (newMode === "AI") {
                // When switching to AI, stop any ongoing search
                setIsSearching(false);
                setPlayerFound(false);
                setMatchTimer(0);
                toast.success("Lobby mode set to AI");
            } else {
                toast.success("Lobby mode set to Multiplayer");
            }
        } catch (error) {
            // eslint-disable-next-line no-console
            console.error("Failed to update lobby mode:", error);
            toast.error("Failed to update lobby mode");
        } finally {
            setIsUpdatingMode(false);
        }
    }

    async function handleStartGame() {
        try {
            const response = await api.post("/api/game-sessions", {
                gameId: "11111111-1111-1111-1111-111111111111",
                player1Id: "eb9ba0fc-7ce8-4f8f-97d4-462b659c0d1d",
                player2Id: "11111111-1111-1111-1111-111111111111",
                mode: "MULTIPLAYER"
            });

            const data = response.data;

            // eslint-disable-next-line no-console
            console.log("Game session created:", data);

            window.open(data.launchUrl, "_blank");
        } catch (err) {
            // eslint-disable-next-line no-console
            console.error("Failed to start game:", err);
        }
    }

    const handlePlayAI = async () => {
        await updateLobbyMode("AI");
        toast.success("Starting game vs AI!");
        // here later you can trigger actual AI game start via API
    };

    const handleSwitchToMultiplayer = async () => {
        await updateLobbyMode("MULTIPLAYER");
        // After switching back, user can search/join again
    };

    return (
        <div className="space-y-8">
            {/* Top section depends on current mode */}
            <div className="glass-effect rounded-2xl p-8 md:p-12 border border-border glow-animation">
                {mode === "MULTIPLAYER" ? (
                    <>
                        {!isSearching && !playerFound && (
                            <InitialSearchState
                                handleSearch={handleSearch}
                                handleJoinWithCode={handleJoinWithCode}
                            />
                        )}
                        {isSearching && !playerFound && (
                            <SearchingState matchTimer={matchTimer} handleCancel={handleCancel} />
                        )}
                        {playerFound && (
                            <MatchFoundState handleStartGame={handleStartGame} handleCancel={handleCancel} />
                        )}
                    </>
                ) : (
                    <div className="flex flex-col items-center gap-4 text-center">
                        <p className="text-foreground/80">
                            You&apos;re currently set to <span className="font-semibold">Play vs AI</span>.
                        </p>
                        <button
                            type="button"
                            onClick={handleSwitchToMultiplayer}
                            disabled={isUpdatingMode}
                            className="px-6 py-2 rounded-lg font-semibold bg-blue-500/20 border border-blue-400/60 text-blue-200 hover:bg-blue-500 hover:text-white transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isUpdatingMode ? "Switching..." : "Play Multiplayer"}
                        </button>
                    </div>
                )}
            </div>

            <div className="hidden md:flex items-center justify-center text-foreground/50 font-bold text-xl">
                OR
            </div>

            <AIPlayCard handlePlayAI={handlePlayAI} />
        </div>
    );
}
