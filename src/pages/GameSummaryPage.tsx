import {useParams} from "react-router-dom"
import {GameSummaryHeader} from "../components/gameSummary/GameSummaryHeader.tsx";
import {GameSummaryStats} from "../components/gameSummary/GameSummaryStats.tsx";
import {GameSummaryActions} from "../components/gameSummary/GameSummaryActions.tsx";
import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import {ChatbotFloatingButton} from "../components/common/ChatBotFloatingButton.tsx";


// Mock data - in real app, fetch from API using matchId
const MOCK_GAME_DATA = {
    message: "Game simulated successfully",
    matchId: "be3546b4-e6f1-436c-9a33-bf39a7b4c059",
    winner: "eb9ba0fc-7ce8-4f8f-97d4-462b659c0d1d",
    stats: {
        moves: 24,
        durationSeconds: 51,
        randomValue: 0.9863488063172243,
    },
}

export default function GameSummaryPage() {
    useParams<{ id: string; }>()

    // TODO: Replace with actual API call using the id parameter
    const gameData = MOCK_GAME_DATA

    return (
        <main className="min-h-screen bg-background">
            <Navbar/>
            <div className="max-w-2xl mx-auto px-4 pt-30">
                <GameSummaryHeader
                    matchId={gameData.matchId}
                    winner={gameData.winner}
                    playerName="eb9ba0fc-7ce8-4f8f-97d4-462b659c0d1d"
                />

                <GameSummaryStats
                    moves={gameData.stats.moves}
                    durationSeconds={gameData.stats.durationSeconds}
                    randomValue={gameData.stats.randomValue}
                />

                <GameSummaryActions/>
            </div>

            <ChatbotFloatingButton/>
            <Footer/>
        </main>
    )
}
