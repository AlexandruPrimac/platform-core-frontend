import {useParams} from "react-router-dom"
import {useContext, useEffect, useState} from "react"
import {GameSummaryHeader} from "../components/gameSummaryPage/GameSummaryHeader.tsx";
import {GameSummaryStats} from "../components/gameSummaryPage/GameSummaryStats.tsx";
import {GameSummaryActions} from "../components/gameSummaryPage/GameSummaryActions.tsx";
import {GameAchievements} from "../components/gameSummaryPage/GameAchievements.tsx";
import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import SecurityContext from "../context/SecurityContext";
import {gameStatsApi} from "../services/gameStatsService";
import type {GameSessionStats} from "../model/gameSessionStats";

export default function GameSummaryPage() {
    const {id: matchId} = useParams<{ id: string }>()
    const {playerId} = useContext(SecurityContext)
    const [gameData, setGameData] = useState<GameSessionStats | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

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
            </div>
            <Footer/>
        </main>
    )
}
