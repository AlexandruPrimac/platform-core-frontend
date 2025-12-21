import {type JSX, useEffect, useMemo, useState} from "react";
import {useParams} from "react-router-dom";
import {toast} from "sonner";

import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx";

import {LobbyHeader} from "../components/lobby/LobbyHeader.tsx";
import {LobbyGameInfo} from "../components/lobby/LobbyGameInfo.tsx";
import {LobbyPlayerWaiting} from "../components/lobby/LobbyPlayerWaiting.tsx";
import {LobbyModeSelection} from "../components/lobby/LobbyModeSelection.tsx";
import {LobbyStartSection} from "../components/lobby/LobbyStartSection.tsx";
import {LobbyStep} from "../components/lobby/LobbyStep.tsx";
import {AiDifficultySection} from "../components/lobby/AiDifficultySection.tsx";
import {MultiplayerSection} from "../components/lobby/MultiplayerSection.tsx";

import {useLobbyWebSocket} from "../hooks/lobby/useLobbyWebSocket.ts";
import {getCurrentPlayerId} from "../services/player/playerService.ts";
import {keycloak} from "../context/security/SecurityContextProvider.tsx";

import type {Difficulty, LobbyMode} from "../model/lobby/lobby.ts";
import type {Game} from "../model/games/game.ts";

interface LobbyPageProps {
    game: Game;
    initialInviteLink?: string;
    initialInviteCode?: string;
    isOwner: boolean;
}

/**
 * LobbyPage
 *
 * Responsibilities:
 * - Connect to lobby WebSocket
 * - Orchestrate lobby flow (AI vs Multiplayer)
 * - Handle owner vs guest behavior
 * - Render lobby steps and game start conditions
 */
export function LobbyPage({game, initialInviteLink, initialInviteCode, isOwner,}: LobbyPageProps): JSX.Element {

    const {lobbyId} = useParams<{ lobbyId: string }>();

    // Local UI state (used as fallback before server sync)
    const [mode, setMode] = useState<LobbyMode>("UNDECIDED");
    const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
    const [localOpponentJoined, setLocalOpponentJoined] = useState(false);

    // Derived invite values (stable for lifetime of page)
    const inviteLink =
        initialInviteLink ?? `${window.location.origin}/lobby/${lobbyId}`;
    const inviteCode =
        initialInviteCode ?? lobbyId?.substring(0, 6).toUpperCase() ?? "";

    // Auth / identity
    const currentPlayerId = getCurrentPlayerId();
    const accessToken = keycloak.token ?? undefined;

    /**
     * WebSocket connection & authoritative lobby state
     */
    const {
        isConnected,
        lobbyStatus,
        lobbyMode: serverMode,
        aiDifficulty: serverDifficulty,
        opponentJoined: serverOpponentJoined,
        setLobbyModeOnServer,
        setAiDifficultyOnServer,
        startGameOnServer,
        joinLobbyOnServer,
    } = useLobbyWebSocket({
        lobbyId: lobbyId ?? "",
        currentPlayerId,
        accessToken,
        onGameStarted: (redirectUrl) => {
            window.location.href = redirectUrl;
        },
    });

    /**
     * Join lobby automatically if user is not the owner
     */
    useEffect(() => {
        if (isConnected && !isOwner) {
            joinLobbyOnServer();
        }
    }, [isConnected, isOwner, joinLobbyOnServer]);

    /**
     * Show feedback when opponent joins
     * Server state is the source of truth
     */
    useEffect(() => {
        if (serverOpponentJoined) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setLocalOpponentJoined(true);
            toast.success("Opponent joined the lobby!");
        }
    }, [serverOpponentJoined]);

    /**
     * Effective lobby state
     * Server state wins, local state is a fallback
     */
    const effectiveMode = serverMode ?? mode;
    const effectiveDifficulty = serverDifficulty ?? difficulty;
    const effectiveOpponentJoined =
        serverOpponentJoined || localOpponentJoined;

    /**
     * Derived readiness flags
     */
    const {isAiReady, isMultiReady} = useMemo(() => {
        return {
            isAiReady: effectiveMode === "AI" && effectiveDifficulty !== null,
            isMultiReady:
                effectiveMode === "MULTIPLAYER" && effectiveOpponentJoined,
        };
    }, [effectiveMode, effectiveDifficulty, effectiveOpponentJoined]);

    /**
     * Handle mode selection (owner only)
     */
    const handleModeSelect = (selectedMode: LobbyMode) => {
        setMode(selectedMode);
        setDifficulty(null);

        setLobbyModeOnServer(selectedMode);
        toast.info(`Mode set to ${selectedMode}`);
    };

    /**
     * Handle AI difficulty selection
     */
    const handleDifficultyChange = (selectedDifficulty: Difficulty) => {
        setDifficulty(selectedDifficulty);
        setAiDifficultyOnServer(selectedDifficulty);
    };

    /**
     * Start game if lobby is ready
     */
    const handleStartGame = () => {
        toast("Starting game...", {duration: 1200});

        if (isAiReady || isMultiReady) {
            startGameOnServer();
        }
    };

    /**
     * Guard: invalid lobby link
     */
    if (!lobbyId) {
        return (
            <div className="min-h-screen bg-background">
                <Navbar/>
                <main className="pt-24 pb-20 px-4 text-center text-foreground">
                    <h1 className="text-2xl font-bold mb-4">Invalid lobby link</h1>
                    <p className="text-muted-foreground">
                        No lobby ID was provided in the URL.
                    </p>
                </main>
                <Footer/>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="pt-28 pb-24 px-4 flex justify-center">
                <div className="w-full max-w-7xl space-y-10 animate-fadeIn">
                    {/* HEADER */}
                    <div className="liquid-glass p-6 rounded-xl shadow-xl border border-purple-500">
                        <LobbyHeader
                            isOwner={isOwner}
                            isConnected={isConnected}
                            lobbyStatus={lobbyStatus}
                        />
                    </div>

                    {/* MAIN GRID */}
                    <div className="grid gap-8 md:grid-cols-[1.2fr_2fr]">
                        {/* LEFT – GAME INFO */}
                        <div className="liquid-glass rounded-xl p-6 shadow-xl border border-purple-500">
                            <LobbyGameInfo game={game}/>
                        </div>

                        {/* RIGHT – LOBBY FLOW */}
                        <section className="glass-effect rounded-xl p-8 shadow-2xl border border-purple-500 space-y-8">
                            {!isOwner ? (
                                <LobbyPlayerWaiting mode={effectiveMode}/>
                            ) : (
                                <>
                                    {/* STEP INDICATOR */}
                                    <div
                                        className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                                        <LobbyStep
                                            stepNumber={1}
                                            label="Choose mode"
                                            active={effectiveMode === "UNDECIDED"}
                                            completed={effectiveMode !== "UNDECIDED"}
                                        />
                                        <div className="h-px flex-1 bg-border mx-2"/>
                                        <LobbyStep
                                            stepNumber={2}
                                            label={
                                                effectiveMode === "AI"
                                                    ? "Difficulty"
                                                    : "Invite player"
                                            }
                                            active={effectiveMode !== "UNDECIDED"}
                                            completed={isAiReady || isMultiReady}
                                        />
                                        <div className="h-px flex-1 bg-border mx-2"/>
                                        <LobbyStep
                                            stepNumber={3}
                                            label="Ready to start"
                                            active={isAiReady || isMultiReady}
                                            completed={false}
                                        />
                                    </div>

                                    {/* STEP 1 – MODE */}
                                    <div className="liquid-glass rounded-xl p-4 border border-purple-500">
                                        <LobbyModeSelection
                                            mode={effectiveMode}
                                            onSelectMode={handleModeSelect}
                                        />
                                    </div>

                                    {/* STEP 2 – DETAILS */}
                                    <div className="border-t border-border pt-6 min-h-[180px]">
                                        {effectiveMode === "UNDECIDED" && (
                                            <p className="text-sm text-muted-foreground italic text-center opacity-70">
                                                Choose a mode to continue
                                            </p>
                                        )}

                                        {effectiveMode === "AI" && (
                                            <AiDifficultySection
                                                difficulty={effectiveDifficulty}
                                                onChangeDifficulty={handleDifficultyChange}
                                            />
                                        )}

                                        {effectiveMode === "MULTIPLAYER" && (
                                            <MultiplayerSection
                                                inviteLink={inviteLink}
                                                inviteCode={inviteCode}
                                                isOpponentJoined={effectiveOpponentJoined}
                                                onSimulateJoin={() =>
                                                    setLocalOpponentJoined(true)
                                                }
                                            />
                                        )}
                                    </div>

                                    {/* STEP 3 – START */}
                                    <div className="pt-4">
                                        <LobbyStartSection
                                            mode={effectiveMode}
                                            difficulty={effectiveDifficulty}
                                            isOpponentJoined={effectiveOpponentJoined}
                                            isAiReady={isAiReady}
                                            isMultiReady={isMultiReady}
                                            onStartGame={handleStartGame}
                                        />
                                    </div>
                                </>
                            )}
                        </section>
                    </div>
                </div>
            </main>

            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    );
}
