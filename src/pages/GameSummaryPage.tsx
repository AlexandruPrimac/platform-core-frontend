import {useParams} from "react-router-dom"
import {useContext, useEffect, useState} from "react"

import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import SecurityContext from "../context/security/SecurityContext.ts";
import {gameStatsApi} from "../services/game/gameStatsService.ts";
import type {GameSessionStats} from "../model/games/gameSessionStats.ts";
import {GameSummaryHeader} from "../components/gameSummary/GameSummaryHeader.tsx";
import {GameSummaryStats} from "../components/gameSummary/GameSummaryStats.tsx";
import {GameAchievements} from "../components/gameSummary/GameAchievements.tsx";
import {GameSummaryActions} from "../components/gameSummary/GameSummaryActions.tsx";
import AchievementCard from "../components/gameSummary/AchievementCard.tsx";

/**
 * GameSummaryPage
 *
 * Responsibilities:
 * - Fetch game session results by match ID
 * - Handle loading and error states
 * - Display summary, stats, and achievements for a finished game
 */
export default function GameSummaryPage() {
    const {id: matchId} = useParams<{ id: string }>()
    const {playerId} = useContext(SecurityContext)
    const [gameData, setGameData] = useState<GameSessionStats | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    // Fetch game session statistics when match ID is available
    useEffect(() => {
        if (!matchId) {
            setError("No match ID provided")
            setLoading(false)
            return
        }

        const fetchGameData = async () => {
            try {
                setLoading(true)
                const data = await gameStatsApi.getGameSessionStats(matchId)
                setGameData(data)
            } catch (err) {
                console.error("Failed to fetch game session stats:", err)
                setError("Failed to load game results")
            } finally {
                setLoading(false)
            }
        }

        fetchGameData()
    }, [matchId])

    if (loading) {
        return (
            <main className="min-h-screen bg-background">
                <Navbar/>
                <div className="max-w-2xl mx-auto px-4 pt-30 text-center">
                    <p className="text-muted-foreground">Loading game results...</p>
                </div>
                <Footer/>
            </main>
        )
    }

    if (error || !gameData) {
        return (
            <main className="min-h-screen bg-background">
                <Navbar/>
                <div className="max-w-2xl mx-auto px-4 pt-30 text-center">
                    <p className="text-destructive">{error || "Failed to load game data"}</p>
                </div>
                <Footer/>
            </main>
        )
    }

    return (
        <main className="min-h-screen bg-background">
            <Navbar/>
            <div className="max-w-2xl mx-auto px-4 pt-30">
                <GameSummaryHeader
                    matchId={gameData.matchId}
                    winnerId={gameData.winner.playerId}
                    winnerName={gameData.winner.playerName}
                    currentPlayerId={playerId || ""}
                />

                <GameSummaryStats
                    stats={gameData.stats}
                />

                <GameAchievements
                    achievements={gameData.achievements}
                    currentPlayerId={playerId || ""}
                />

                <GameSummaryActions/>

                {gameData.achievements.length > 0 && (
                    <div className="mt-1">
                        <h2 className="text-2xl font-bold mb-4">New Achievements</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {gameData.achievements.map((ach) => (
                                <AchievementCard achievement={ach} key={ach.achievementId}/>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            <Footer/>
        </main>
    )
}
