import {useContext, useState} from "react"
import {useNavigate, useParams} from "react-router-dom"
import {ArrowLeft} from "lucide-react"
import {usePlayerAchievements} from "../hooks/games/useAchievements.ts"
import {usePlayerGame} from "../hooks/games/usePlayerGame.ts"
import Navbar from "../components/common/Navbar.tsx"
import SecurityContext from "../context/security/SecurityContext.ts"
import GameHeader from "../components/gameOverview/GameHeader.tsx";
import GameInfoCard from "../components/gameOverview/GameInfoCard.tsx";
import StatsOverview from "../components/gameOverview/StatsOverview.tsx";
import FilterButtons from "../components/gameOverview/FilterButtons.tsx";
import AchievementsList from "../components/gameOverview/AchievementsList.tsx";
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx";
import Footer from "../components/common/Footer.tsx";

/**
 * Filter types for achievements list
 */
type FilterType = "all" | "unlocked" | "locked" | "in-progress"
/**
 * GameOverviewPage
 *
 * Responsibilities:
 * - Fetch player achievements for a game
 * - Fetch basic game information
 * - Compute achievement statistics
 * - Handle filtering of achievements
 * - Orchestrate overview UI components
 */
export default function GameOverviewPage() {
    const {gameId} = useParams<{ gameId: string }>()
    const navigate = useNavigate()
    const {playerId} = useContext(SecurityContext)

    const {data: achievements = [], isLoading, error} = usePlayerAchievements(playerId, gameId)
    const {data: game} = usePlayerGame(gameId)

    const [filter, setFilter] = useState<FilterType>("all")

    // Calculate statistics
    const stats = {
        total: achievements.length,
        unlocked: achievements.filter((a) => a.unlocked).length,
        totalPoints: achievements.reduce((sum, a) => sum + (a.unlocked ? a.points : 0), 0),
        maxPoints: achievements.reduce((sum, a) => sum + a.points, 0),
        inProgress: achievements.filter((a) => !a.unlocked && a.currentProgress && a.targetValue).length,
    }

    // Filter achievements
    const filteredAchievements = achievements.filter((achievement) => {
        if (filter === "all") return true
        if (filter === "unlocked") return achievement.unlocked
        if (filter === "locked") return !achievement.unlocked
        if (filter === "in-progress") return !achievement.unlocked && achievement.currentProgress && achievement.targetValue
        return true
    })

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="max-w-screen-2xl mx-auto px-6 pt-24 pb-12">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform"/>
                    <span className="font-medium">Back</span>
                </button>

                <GameHeader/>

                {game && <GameInfoCard game={game}/>}

                <StatsOverview stats={stats}/>
                <FilterButtons filter={filter} onFilterChange={setFilter}/>

                <AchievementsList
                    achievements={filteredAchievements}
                    isLoading={isLoading}
                    error={error}
                />
            </main>
            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    )
}