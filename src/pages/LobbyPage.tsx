import {type JSX, useEffect, useState} from "react"
import {useParams} from "react-router-dom"
import Navbar from "../components/common/Navbar.tsx"
import Footer from "../components/common/Footer.tsx"
import type {Difficulty, LobbyMode} from "../model/lobby/lobby.ts"
import {LobbyStep} from "../components/lobby/LobbyStep.tsx"
import {AiDifficultySection} from "../components/lobby/AiDifficultySection.tsx"
import {MultiplayerSection} from "../components/lobby/MultiplayerSection.tsx"
import {useLobbyWebSocket} from "../hooks/lobby/useLobbyWebSocket.ts"
import {getCurrentPlayerId} from "../services/player/playerService.ts"
import {keycloak} from "../context/security/SecurityContextProvider.tsx"
import {LobbyHeader} from "../components/lobby/LobbyHeader.tsx";
import {LobbyGameInfo} from "../components/lobby/LobbyGameInfo.tsx";
import {LobbyPlayerWaiting} from "../components/lobby/LobbyPlayerWaiting.tsx";
import {LobbyModeSelection} from "../components/lobby/LobbyModeSelection.tsx";
import {LobbyStartSection} from "../components/lobby/LobbyStartSection.tsx";
import {toast} from "sonner";
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx";
import type {Game} from "../model/games/game.ts";

interface LobbyPageProps {
    game: Game;
    initialInviteLink?: string;
    initialInviteCode?: string;
    isOwner: boolean;
}

export function LobbyPage({
                              game,
                              initialInviteLink,
                              initialInviteCode,
                              isOwner
                          }: LobbyPageProps): JSX.Element {
    useEffect(() => {
        console.log("Lobby game:", game);
    }, [game]);

    const {lobbyId} = useParams<{ lobbyId: string }>();
    const [mode, setMode] = useState<LobbyMode>("UNDECIDED");
    const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
    const [isOpponentJoined, setIsOpponentJoined] = useState(false);

    const [inviteLink] = useState(initialInviteLink ?? `${window.location.origin}/lobby/${lobbyId}`);
    const [inviteCode] = useState(initialInviteCode ?? lobbyId?.substring(0, 6).toUpperCase() ?? "");

    const currentPlayerId = getCurrentPlayerId();
    const accessToken = keycloak.token ?? undefined;

    const {
        isConnected,
        lobbyStatus,
        lobbyMode,
        aiDifficulty: serverAiDifficulty,
        opponentJoined,
        setLobbyModeOnServer,
        setAiDifficultyOnServer,
        startGameOnServer,
        joinLobbyOnServer
    } = useLobbyWebSocket({
        lobbyId: lobbyId ?? "",
        currentPlayerId,
        accessToken,
        onGameStarted: (redirectUrl) => (window.location.href = redirectUrl)
    });

    useEffect(() => {
        if (isConnected && !isOwner) joinLobbyOnServer();
    }, [isConnected, isOwner, joinLobbyOnServer]);

    useEffect(() => {
        if (opponentJoined) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsOpponentJoined(true);
            toast.success("Opponent joined the lobby!");
        }
    }, [opponentJoined]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (lobbyMode) setMode(lobbyMode);
    }, [lobbyMode]);

    useEffect(() => {
        // Sync local difficulty state with server
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (serverAiDifficulty) setDifficulty(serverAiDifficulty);
    }, [serverAiDifficulty]);

    const isAiReady = mode === "AI" && difficulty !== null;
    const isMultiReady = mode === "MULTIPLAYER" && isOpponentJoined;

    const handleModeSelect = (selectedMode: LobbyMode) => {
        setMode(selectedMode);
        setDifficulty(null);
        setLobbyModeOnServer(selectedMode);

        toast.info(`Mode set to ${selectedMode}`);
    };

    const handleDifficultyChange = (selectedDifficulty: Difficulty) => {
        setDifficulty(selectedDifficulty);
        setAiDifficultyOnServer(selectedDifficulty);
    };

    const handleStartGame = () => {
        toast("Starting game...", {duration: 1200});
        if ((mode === "AI" && difficulty) || (mode === "MULTIPLAYER" && isOpponentJoined)) {
            startGameOnServer();
        }
    };

    if (!lobbyId) return (
        <div className="min-h-screen bg-background">
            <Navbar/>
            <main className="pt-24 pb-20 px-4 text-center text-foreground">
                <h1 className="text-2xl font-bold mb-4">Invalid lobby link</h1>
                <p className="text-muted-foreground">No lobby ID was provided in the URL.</p>
            </main>
            <Footer/>
        </div>
    );

    return (
        <div className="min-h-screen bg-background">

            <Navbar/>

            <main className="pt-28 pb-24 px-4 flex justify-center">
                <div className="w-full max-w-7xl space-y-10 animate-fadeIn">

                    {/* HEADER */}
                    <div className="liquid-glass p-6 rounded-xl shadow-xl border border-purple-500">
                        <LobbyHeader isOwner={isOwner} isConnected={isConnected} lobbyStatus={lobbyStatus}/>
                    </div>

                    {/* GRID */}
                    <div className="grid gap-8 md:grid-cols-[1.2fr_2fr]">

                        {/* LEFT – GAME INFO */}
                        <div className="liquid-glass rounded-xl p-6 shadow-xl border border-purple-500">
                            <LobbyGameInfo game={game}/>
                        </div>

                        {/* RIGHT – FLOW PANEL */}
                        <section className="glass-effect rounded-xl p-8 shadow-2xl border border-purple-500 space-y-8">
                            {!isOwner ? (
                                <LobbyPlayerWaiting mode={mode}/>
                            ) : (
                                <>
                                    {/* STEPS */}
                                    <div
                                        className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                                        <LobbyStep stepNumber={1} label="Choose mode" active={mode === "UNDECIDED"}
                                                   completed={mode !== "UNDECIDED"}/>
                                        <div className="h-px flex-1 bg-border mx-2"/>
                                        <LobbyStep stepNumber={2} label={mode === "AI" ? "Difficulty" : "Invite player"}
                                                   active={mode !== "UNDECIDED"}
                                                   completed={!!(mode === "AI" && difficulty) || (mode === "MULTIPLAYER" && isOpponentJoined)}/>
                                        <div className="h-px flex-1 bg-border mx-2"/>
                                        <LobbyStep stepNumber={3} label="Ready to start"
                                                   active={isAiReady || isMultiReady} completed={false}/>
                                    </div>

                                    {/* STEP 1 – MODE SELECTION */}
                                    <div className="liquid-glass rounded-xl p-4 border border-purple-500">
                                        <LobbyModeSelection mode={mode} onSelectMode={handleModeSelect}/>
                                    </div>

                                    {/* STEP 2 – AI / MULTIPLAYER */}
                                    <div className="border-t border-border pt-6 min-h-[180px]">
                                        {mode === "UNDECIDED" && (
                                            <p className="text-sm text-muted-foreground italic text-center opacity-70">
                                                Choose a mode to continue
                                            </p>
                                        )}
                                        {mode === "AI" && <AiDifficultySection difficulty={difficulty}
                                                                               onChangeDifficulty={handleDifficultyChange}/>}
                                        {mode === "MULTIPLAYER" &&
                                            <MultiplayerSection inviteLink={inviteLink} inviteCode={inviteCode}
                                                                isOpponentJoined={isOpponentJoined}
                                                                onSimulateJoin={() => setIsOpponentJoined(true)}/>}
                                    </div>

                                    {/* STEP 3 – START GAME */}
                                    <div className="pt-4">
                                        <LobbyStartSection mode={mode} difficulty={difficulty}
                                                           isOpponentJoined={isOpponentJoined} isAiReady={isAiReady}
                                                           isMultiReady={isMultiReady} onStartGame={handleStartGame}/>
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