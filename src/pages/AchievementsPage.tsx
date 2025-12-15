import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import {useContext, useState} from "react";
import SecurityContext from "../context/SecurityContext";
import {useAchievements} from "../hooks/useAchievements";
import AchievementCard from "../components/achievementsPage/AchievementCard";
import AchievementDetailsModal from "../components/achievementsPage/AchievementDetailsModal";
import type { Achievement } from "../model/achievement";

export default function AchievementsPage() {
    const {playerId} = useContext(SecurityContext);
    const {data, isLoading} = useAchievements(playerId || "");
    const [selected, setSelected] = useState<Achievement | null>(null);

    return (
        <main className="min-h-screen bg-background">
            <Navbar/>

            <div className="max-w-6xl mx-auto px-6 py-20">
                <h1 className="text-5xl font-bold mb-10 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Achievements
                </h1>

                {isLoading && (
                    <p className="text-muted-foreground">Loading achievements...</p>
                )}

                {data && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {data.map((ach: Achievement) => (
                            <AchievementCard
                                key={ach.achievementId}
                                achievement={ach}
                                onClick={() => setSelected(ach)}
                            />
                        ))}
                    </div>
                )}
            </div>

            <Footer/>

            <AchievementDetailsModal
                achievement={selected}
                onClose={() => setSelected(null)}
            />
        </main>
    );
}
