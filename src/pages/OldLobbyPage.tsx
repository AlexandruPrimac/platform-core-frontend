import { type JSX, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import LobbyCard from "../components/lobbyPage/LobbyCard.tsx";
import { useLobbyWebSocket } from "../hooks/useLobbyWebSocket.ts";
import { getCurrentPlayerId } from "../services/playerService.ts";
import { keycloak } from "../context/SecurityContextProvider";

export default function OldLobbyPage(): JSX.Element {
    const [isSearching, setIsSearching] = useState(false);
    const [playerFound, setPlayerFound] = useState(false);

    // Read lobbyId from /lobby/:lobbyId
    const { lobbyId } = useParams<{ lobbyId: string }>();

    // Extract current playerId from Keycloak token (sub)
    const currentPlayerId = getCurrentPlayerId();

    // Extract JWT access token from Keycloak (optional for WebSockets)
    const accessToken = keycloak.token ?? undefined;

    // If URL is incorrect → give user feedback
    if (!lobbyId) {
        return (
            <div className="bg-transparent">
                <Navbar />
                <main className="pt-24 pb-20 px-4">
                    <div className="max-w-2xl mx-auto text-center">
                        <h1 className="text-2xl font-bold mb-4">Invalid lobby link</h1>
                        <p className="text-foreground/70">
                            No lobby ID was provided in the URL.
                        </p>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    // Connect to WebSocket
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { isConnected, lobbyStatus, opponentJoined } = useLobbyWebSocket({
        lobbyId,
        currentPlayerId,
        accessToken,
        onGameStarted: (redirectUrl: string) => {
            window.location.href = redirectUrl;
        }
    });

    // Sync UI when opponent joins
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        if (opponentJoined) {
            setPlayerFound(true);
            setIsSearching(false);
        }
    }, [opponentJoined]);

    return (
        <div className="bg-transparent">
            <Navbar />
            <main className="pt-24 pb-20 px-4">
                <div className="max-w-2xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold mb-4">
                            Find Your Opponent
                        </h1>
                        <p className="text-foreground/70 mb-4">
                            Start searching for an online opponent or join a friend&apos;s lobby using a code.
                        </p>

                        {/* WebSocket status */}
                        <div className="inline-flex flex-col items-center gap-1 text-sm text-foreground/60">
                            <span>
                                WebSocket:{" "}
                                <span className={isConnected ? "text-green-500" : "text-red-500"}>
                                    {isConnected ? "Connected" : "Disconnected"}
                                </span>
                            </span>

                            {lobbyStatus && (
                                <span>
                                    Lobby status:{" "}
                                    <span className="font-semibold">{lobbyStatus}</span>
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Lobby UI */}
                    <LobbyCard
                        lobbyId={lobbyId}
                        isSearching={isSearching}
                        setIsSearching={setIsSearching}
                        playerFound={playerFound}
                        setPlayerFound={setPlayerFound}
                    />
                </div>
            </main>
            <Footer />
        </div>
    );
}
