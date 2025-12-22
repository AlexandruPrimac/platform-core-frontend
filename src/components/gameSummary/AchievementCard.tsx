import type {Achievement} from "../../model/games/achievement.ts";
import AchievementProgressBar from "./AchievementProgressBar.tsx";
import {Lock, Trophy} from "lucide-react";

interface Props {
    achievement: Achievement;
    onClick?: () => void;
}

export default function AchievementCard({achievement, onClick}: Props) {
    const meta = achievement.metadata;
    const completed = meta.completed;
    const percentage = meta.percentage ?? 0;

    return (
        <button
            onClick={onClick}
            className={`
                glass-effect p-5 rounded-2xl w-full text-left border transition-all
                ${completed ? "border-primary/40" : "border-white/10 opacity-70"}
                hover:border-primary/60 hover:scale-[1.02]
            `}
        >
            {/* Top */}
            <div className="flex items-center justify-between mb-4">
                <img
                    src={meta.icon_url}
                    alt={achievement.achievementName}
                    className="w-12 h-12 rounded-md"
                />
                {!completed && <Lock className="text-muted-foreground"/>}
            </div>

            <h3 className="font-bold text-lg">{achievement.achievementName}</h3>

            <p className="text-muted-foreground text-sm mb-3">
                {meta.description}
            </p>

            {/* Category */}
            <p className="text-xs text-accent mb-2 capitalize">{meta.category}</p>

            {/* Progress */}
            {meta.target && (
                <>
                    <AchievementProgressBar percentage={percentage}/>
                    <p className="text-xs text-muted-foreground mt-1">
                        {meta.progress}/{meta.target} — {percentage}%
                    </p>
                </>
            )}

            {/* Completed */}
            {completed && (
                <div className="mt-3 flex items-center gap-2 text-primary">
                    <Trophy size={18}/>
                    <span className="text-sm">Completed</span>
                </div>
            )}
        </button>
    );
}
