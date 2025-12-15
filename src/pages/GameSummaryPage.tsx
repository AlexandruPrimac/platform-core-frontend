import {useParams} from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import {GameSummaryHeader} from "../components/gameSummaryPage/GameSummaryHeader";
import {GameSummaryStats} from "../components/gameSummaryPage/GameSummaryStats";
import {GameSummaryActions} from "../components/gameSummaryPage/GameSummaryActions";
import AchievementCard from "../components/achievementsPage/AchievementCard";
import type { Achievement } from "../model/achievement";

const MOCK_GAME_DATA = {
    message: "Game simulated successfully",
    matchId: "be3546b4-e6f1-436c-9a33-bf39a7b4c059",
    winner: "eb9ba0fc-7ce8-4f8f-97d4-462b659c0d1d",
    stats: { moves: 24, durationSeconds: 51, randomValue: 0.86 },
    achievements: [] as Achievement[],
};

export default function GameSummaryPage() {
    useParams<{ id: string; }>();

    const gameData = MOCK_GAME_DATA;

    return (
        <main className="min-h-screen bg-background">
            <Navbar />
            <div className="max-w-2xl mx-auto px-4 pt-30">

                <GameSummaryHeader
                    matchId={gameData.matchId}
                    winner={gameData.winner}
                    playerName={gameData.winner}
                />

                <GameSummaryStats {...gameData.stats} />

                <GameSummaryActions />

                {gameData.achievements.length > 0 && (
                    <div className="mt-12">
                        <h2 className="text-2xl font-bold mb-4">New Achievements</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {gameData.achievements.map((ach) => (
                                <AchievementCard achievement={ach} key={ach.achievementId} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </main>
    );
}
