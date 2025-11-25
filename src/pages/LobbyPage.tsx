import {type JSX, useEffect, useState} from "react"
import {useParams} from "react-router-dom"
import Navbar from "../components/common/Navbar.tsx"
import Footer from "../components/common/Footer.tsx"
import type {GameInfo} from "../model/game-info.ts"
import type {Difficulty, LobbyMode} from "../model/lobby.ts"
import {LobbyStep} from "../components/newLobbyPage/LobbyStep.tsx"
import {AiDifficultySection} from "../components/newLobbyPage/AiDifficultySection.tsx"
import {MultiplayerSection} from "../components/newLobbyPage/MultiplayerSection.tsx"
import {useLobbyWebSocket} from "../hooks/useLobbyWebSocket.ts"
import {getCurrentPlayerId} from "../services/playerService.ts"
import {keycloak} from "../context/SecurityContextProvider"
import {LobbyHeader} from "../components/newLobbyPage/LobbyHeader.tsx";
import {LobbyGameInfo} from "../components/newLobbyPage/LobbyGameInfo.tsx";
import {LobbyPlayerWaiting} from "../components/newLobbyPage/LobbyPlayerWaiting.tsx";
import {LobbyModeSelection} from "../components/newLobbyPage/LobbyModeSelection.tsx";
import {LobbyStartSection} from "../components/newLobbyPage/LobbyStartSection.tsx";

interface LobbyPageProps {
    game: GameInfo
    initialInviteLink?: string
    initialInviteCode?: string
    isOwner: boolean
}

export function LobbyPage({
                              game,
                              initialInviteLink,
                              initialInviteCode,
                              isOwner,
                          }: LobbyPageProps): JSX.Element {
    const {lobbyId} = useParams<{ lobbyId: string }>()

    const [mode, setMode] = useState<LobbyMode>("UNDECIDED")
    const [difficulty, setDifficulty] = useState<Difficulty | null>(null)
    const [isOpponentJoined, setIsOpponentJoined] = useState<boolean>(false)

    const [inviteLink] = useState<string>(
        initialInviteLink ?? `${window.location.origin}/lobby/${lobbyId}`,
    )
    const [inviteCode] = useState<string>(
        initialInviteCode ?? lobbyId?.substring(0, 6).toUpperCase() ?? ""
    )

    const currentPlayerId = getCurrentPlayerId()
    const accessToken = keycloak.token ?? undefined

    const {
        isConnected,
        lobbyStatus,
        lobbyMode,
        opponentJoined,
        setLobbyModeOnServer,
        startGameOnServer,
        joinLobbyOnServer,
    } = useLobbyWebSocket({
        lobbyId: lobbyId ?? "",
        currentPlayerId,
        accessToken,
        onGameStarted: (redirectUrl: string) => {
            window.location.href = redirectUrl
        },
    })

    // Auto-join when Player 2 connects
    useEffect(() => {
        if (isConnected && !isOwner) {
            console.log("[LobbyPage] Player 2 auto-joining lobby")
            joinLobbyOnServer()
        }
    }, [isConnected, isOwner, joinLobbyOnServer])

    // Sync joined state from server
    useEffect(() => {
        if (opponentJoined) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsOpponentJoined(true)
        }
    }, [opponentJoined])

    // Sync local mode with server mode
    useEffect(() => {
        if (lobbyMode) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setMode(lobbyMode)
        }
    }, [lobbyMode])

    // If URL is incorrect → give user feedback
    if (!lobbyId) {
        return (
            <div className="min-h-screen bg-background">
                <Navbar/>
                <main className="pt-24 pb-20 px-4">
                    <div className="max-w-2xl mx-auto text-center">
                        <h1 className="text-2xl font-bold mb-4 text-foreground">
                            Invalid lobby link
                        </h1>
                        <p className="text-muted-foreground">
                            No lobby ID was provided in the URL.
                        </p>
                    </div>
                </main>
                <Footer/>
            </div>
        )
    }

    const isAiReady = mode === "AI" && difficulty !== null
    const isMultiReady = mode === "MULTIPLAYER" && isOpponentJoined

    const handleModeSelect = (selectedMode: LobbyMode) => {
        setMode(selectedMode)
        setDifficulty(null)
        setLobbyModeOnServer(selectedMode)
    }

    const handleStartGame = () => {
        if (mode === "AI" && difficulty !== null) {
            startGameOnServer()
        }
        if (mode === "MULTIPLAYER" && isOpponentJoined) {
            startGameOnServer()
        }
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>
            <main className="pt-24 pb-20 px-4 flex justify-center">
                <div className="w-full max-w-6xl">
                    {/* Header */}
                    <LobbyHeader
                        isOwner={isOwner}
                        isConnected={isConnected}
                        lobbyStatus={lobbyStatus}
                    />

                    {/* Main lobby layout */}
                    <div className="grid gap-6 md:grid-cols-[1.3fr_2fr]">
                        {/* LEFT: Game info */}
                        <LobbyGameInfo game={game}/>

                        {/* RIGHT: Lobby flow */}
                        <section className="glass-effect rounded-2xl p-6 shadow-xl flex flex-col gap-6">
                            {!isOwner ? (
                                // PLAYER 2 VIEW: Just waiting
                                <LobbyPlayerWaiting mode={mode}/>
                            ) : (
                                // PLAYER 1 VIEW: Full lobby controls
                                <>
                                    {/* Step indicator */}
                                    <div
                                        className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                                        <LobbyStep
                                            stepNumber={1}
                                            label="Choose mode"
                                            active={mode === "UNDECIDED"}
                                            completed={mode !== "UNDECIDED"}
                                        />
                                        <div className="h-px flex-1 bg-border mx-2"/>
                                        <LobbyStep
                                            stepNumber={2}
                                            label={mode === "AI" ? "Difficulty" : "Invite player"}
                                            active={mode !== "UNDECIDED"}
                                            completed={
                                                (mode === "AI" && difficulty !== null) ||
                                                (mode === "MULTIPLAYER" && isOpponentJoined)
                                            }
                                        />
                                        <div className="h-px flex-1 bg-border mx-2"/>
                                        <LobbyStep
                                            stepNumber={3}
                                            label="Ready to start"
                                            active={isAiReady || isMultiReady}
                                            completed={false}
                                        />
                                    </div>

                                    {/* Step 1 – Mode selection */}
                                    <LobbyModeSelection mode={mode} onSelectMode={handleModeSelect}/>

                                    {/* Step 2 – Conditional content */}
                                    <div className="border-t border-border pt-4 flex-1">
                                        {mode === "UNDECIDED" && (
                                            <p className="text-sm text-muted-foreground italic">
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
                                    <LobbyStartSection
                                        mode={mode}
                                        difficulty={difficulty}
                                        isOpponentJoined={isOpponentJoined}
                                        isAiReady={isAiReady}
                                        isMultiReady={isMultiReady}
                                        onStartGame={handleStartGame}
                                    />
                                </>
                            )}
                        </section>
                    </div>
                </div>
            </main>
            <Footer/>
        </div>
    )
}