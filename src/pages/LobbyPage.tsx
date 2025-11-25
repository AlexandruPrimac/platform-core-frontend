import { type JSX, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";

import type { GameInfo } from "../model/game-info.ts";
import type { Difficulty, LobbyMode } from "../model/lobby.ts";

import { LobbyStep } from "../components/newLobbyPage/LobbyStep.tsx";
import { ModeCard } from "../components/newLobbyPage/ModeCard.tsx";
import { AiDifficultySection } from "../components/newLobbyPage/AiDifficultySection.tsx";
import { MultiplayerSection } from "../components/newLobbyPage/MultiplayerSection.tsx";

import { useLobbyWebSocket } from "../hooks/useLobbyWebSocket.ts";
import { getCurrentPlayerId } from "../services/playerService.ts";
import { keycloak } from "../context/SecurityContextProvider";

interface LobbyPageProps {
    game: GameInfo;
    initialInviteLink?: string;
    initialInviteCode?: string;
    isOwner: boolean;
}

export function LobbyPage({
                              game,
                              initialInviteLink,
                              initialInviteCode,
                              isOwner,
                          }: LobbyPageProps): JSX.Element {
    const { lobbyId } = useParams<{ lobbyId: string }>();

    const [mode, setMode] = useState<LobbyMode>("UNDECIDED");
    const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
    const [isOpponentJoined, setIsOpponentJoined] = useState<boolean>(false);

    const [inviteLink] = useState<string>(
        initialInviteLink ?? `${window.location.origin}/lobby/${lobbyId}`,
    );
    const [inviteCode] = useState<string>(initialInviteCode ?? lobbyId?.substring(0, 6).toUpperCase() ?? "");

    const currentPlayerId = getCurrentPlayerId();
    const accessToken = keycloak.token ?? undefined;

    const {
        isConnected,
        lobbyStatus,
        lobbyMode,
        opponentJoined,
        setLobbyModeOnServer,
        startGameOnServer,
        joinLobbyOnServer, // NEW: Get this from the hook
    } = useLobbyWebSocket({
        lobbyId: lobbyId ?? "",
        currentPlayerId,
        accessToken,
        onGameStarted: (redirectUrl: string) => {
            window.location.href = redirectUrl;
        },
    });

    // NEW: Auto-join when Player 2 connects
    useEffect(() => {
        if (isConnected && !isOwner) {
            console.log('[LobbyPage] Player 2 auto-joining lobby');
            joinLobbyOnServer();
        }
    }, [isConnected, isOwner, joinLobbyOnServer]);

    // Sync joined state from server
    useEffect(() => {
        if (opponentJoined) {
            setIsOpponentJoined(true);
        }
    }, [opponentJoined]);

    // Sync local mode with server mode
    useEffect(() => {
        if (lobbyMode) {
            setMode(lobbyMode);
        }
    }, [lobbyMode]);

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

    const isAiReady = mode === "AI" && difficulty !== null;
    const isMultiReady = mode === "MULTIPLAYER" && isOpponentJoined;

    return (
        <div className="bg-transparent">
            <Navbar />
            <main className="pt-24 pb-20 px-4 flex justify-center bg-slate-950 text-slate-100">
                <div className="w-full max-w-6xl">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <h1 className="text-3xl md:text-4xl font-bold mb-4">
                            Find Your Opponent
                        </h1>
                        <p className="text-foreground/70 mb-4">
                            {isOwner
                                ? "Play against an AI opponent or invite a friend to this lobby."
                                : "You've joined the lobby! Waiting for the host to start the game."}
                        </p>

                        {/* WebSocket status */}
                        <div className="inline-flex flex-col items-center gap-1 text-sm text-foreground/60">
                            <span>
                                WebSocket:{" "}
                                <span
                                    className={isConnected ? "text-green-500" : "text-red-500"}
                                >
                                    {isConnected ? "Connected" : "Disconnected"}
                                </span>
                            </span>

                            {lobbyStatus && (
                                <span>
                                    Lobby status:{" "}
                                    <span className="font-semibold">{lobbyStatus}</span>
                                </span>
                            )}

                            {/* NEW: Show role */}
                            <span>
                                Role:{" "}
                                <span className="font-semibold">
                                    {isOwner ? "Host (Player 1)" : "Guest (Player 2)"}
                                </span>
                            </span>
                        </div>
                    </div>

                    {/* Main lobby layout */}
                    <div className="grid gap-6 md:grid-cols-[1.3fr_2fr]">
                        {/* LEFT: Game info */}
                        <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
                            <h1 className="text-2xl font-semibold tracking-tight">
                                {game.title}
                            </h1>

                            {game.thumbnailUrl && (
                                <div className="rounded-xl overflow-hidden border border-slate-800">
                                    <img
                                        src={game.thumbnailUrl}
                                        alt={game.title}
                                        className="w-full h-40 object-cover"
                                    />
                                </div>
                            )}

                            <p className="text-sm text-slate-300 leading-relaxed">
                                {game.description}
                            </p>

                            <div className="mt-2 grid grid-cols-2 gap-3 text-xs text-slate-300">
                                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                                    <p className="font-semibold text-slate-100 mb-1">Genre</p>
                                    <p>{game.genre}</p>
                                </div>
                                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                                    <p className="font-semibold text-slate-100 mb-1">
                                        Average game
                                    </p>
                                    <p>{game.estimatedDuration}</p>
                                </div>
                                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                                    <p className="font-semibold text-slate-100 mb-1">Players</p>
                                    <p>
                                        {game.minPlayers}–{game.maxPlayers} players
                                    </p>
                                </div>
                                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                                    <p className="font-semibold text-slate-100 mb-1">Modes</p>
                                    <p>AI, Multiplayer</p>
                                </div>
                            </div>
                        </section>

                        {/* RIGHT: Lobby flow */}
                        <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
                            {/* NEW: Show different UI for Player 2 */}
                            {!isOwner ? (
                                // PLAYER 2 VIEW: Just waiting
                                <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
                                    <div className="text-6xl">⏳</div>
                                    <h2 className="text-2xl font-semibold">
                                        You've Joined the Lobby!
                                    </h2>
                                    <p className="text-slate-300 max-w-md">
                                        {mode === "UNDECIDED"
                                            ? "Waiting for the host to select a game mode..."
                                            : `Game mode selected: ${mode}. Waiting for the host to start the game...`}
                                    </p>
                                    <div className="mt-4 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm">
                                        Connected as Player 2
                                    </div>
                                </div>
                            ) : (
                                // PLAYER 1 VIEW: Full lobby controls
                                <>
                                    {/* Step indicator */}
                                    <div className="flex items-center justify-between text-xs font-medium text-slate-300">
                                        <LobbyStep
                                            stepNumber={1}
                                            label="Choose mode"
                                            active={mode === "UNDECIDED"}
                                            completed={mode !== "UNDECIDED"}
                                        />
                                        <div className="h-px flex-1 bg-slate-700 mx-2" />
                                        <LobbyStep
                                            stepNumber={2}
                                            label={mode === "AI" ? "Difficulty" : "Invite player"}
                                            active={mode !== "UNDECIDED"}
                                            completed={
                                                (mode === "AI" && difficulty !== null) ||
                                                (mode === "MULTIPLAYER" && isOpponentJoined)
                                            }
                                        />
                                        <div className="h-px flex-1 bg-slate-700 mx-2" />
                                        <LobbyStep
                                            stepNumber={3}
                                            label="Ready to start"
                                            active={isAiReady || isMultiReady}
                                            completed={false}
                                        />
                                    </div>

                                    {/* Step 1 – Mode selection */}
                                    <div>
                                        <h2 className="text-lg font-semibold mb-3">Select game mode</h2>
                                        <p className="text-sm text-slate-300 mb-4">
                                            Play against an AI opponent or invite a friend for
                                            multiplayer.
                                        </p>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <ModeCard
                                                title="Play vs AI"
                                                description="Instant match against an AI with adjustable difficulty."
                                                selected={mode === "AI"}
                                                onClick={() => {
                                                    setMode("AI");
                                                    setDifficulty(null);
                                                    setLobbyModeOnServer("AI");
                                                }}
                                            />
                                            <ModeCard
                                                title="Multiplayer"
                                                description="Create a lobby, share your invite link, and wait for a friend."
                                                selected={mode === "MULTIPLAYER"}
                                                onClick={() => {
                                                    setMode("MULTIPLAYER");
                                                    setDifficulty(null);
                                                    setLobbyModeOnServer("MULTIPLAYER");
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Step 2 – Conditional content */}
                                    <div className="border-t border-slate-800 pt-4 flex-1">
                                        {mode === "UNDECIDED" && (
                                            <p className="text-sm text-slate-400 italic">
                                                Choose a mode to continue.
                                            </p>
                                        )}

                                        {mode === "AI" && (
                                            <AiDifficultySection
                                                difficulty={difficulty}
                                                onChangeDifficulty={setDifficulty}
                                            />
                                        )}

                                        {mode === "MULTIPLAYER" && (
                                            <MultiplayerSection
                                                inviteLink={inviteLink}
                                                inviteCode={inviteCode}
                                                isOpponentJoined={isOpponentJoined}
                                                onSimulateJoin={() => setIsOpponentJoined(true)}
                                            />
                                        )}
                                    </div>

                                    {/* Step 3 – Ready / Start */}
                                    <div className="border-t border-slate-800 pt-4 flex items-center justify-between gap-4">
                                        <div className="text-xs text-slate-400">
                                            {mode === "AI" && !isAiReady && (
                                                <span>Select a difficulty to start.</span>
                                            )}
                                            {mode === "AI" && isAiReady && (
                                                <span>
                                                    You are ready to play vs{" "}
                                                    <span className="font-semibold">{difficulty}</span> AI.
                                                </span>
                                            )}
                                            {mode === "MULTIPLAYER" && !isOpponentJoined && (
                                                <span>
                                                    Waiting for a second player to join your lobby…
                                                </span>
                                            )}
                                            {mode === "MULTIPLAYER" && isOpponentJoined && (
                                                <span>
                                                    Opponent found! Start the match when you&apos;re
                                                    ready.
                                                </span>
                                            )}
                                            {mode === "UNDECIDED" && (
                                                <span>Select a mode to prepare your game.</span>
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            disabled={!(isAiReady || isMultiReady)}
                                            className={`px-4 py-2 rounded-xl text-sm font-semibold transition
                                                ${
                                                isAiReady || isMultiReady
                                                    ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                                                    : "bg-slate-800 text-slate-500 cursor-not-allowed"
                                            }`}
                                            onClick={() => {
                                                if (mode === "AI" && difficulty !== null) {
                                                    // TODO: send difficulty to backend if needed
                                                    startGameOnServer();
                                                }
                                                if (mode === "MULTIPLAYER" && isOpponentJoined) {
                                                    startGameOnServer();
                                                }
                                            }}
                                        >
                                            Start game
                                        </button>
                                    </div>
                                </>
                            )}
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}