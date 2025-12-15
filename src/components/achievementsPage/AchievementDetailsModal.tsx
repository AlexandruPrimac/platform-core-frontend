import type { Achievement } from "../../model/achievement";
import { X, Trophy } from "lucide-react";

interface Props {
    achievement: Achievement | null;
    onClose: () => void;
}

export default function AchievementDetailsModal({ achievement, onClose }: Props) {
    if (!achievement) return null;

    const meta = achievement.metadata;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-lg flex items-center justify-center z-50">
            <div className="glass-effect rounded-2xl p-8 border border-primary/30 w-full max-w-lg relative">

                <button className="absolute right-4 top-4 text-muted-foreground" onClick={onClose}>
                    <X size={20} />
                </button>

                {/* Icon */}
                <div className="flex justify-center mb-6">
                    <img src={meta.icon_url} className="w-20 h-20" />
                </div>

                <h2 className="text-3xl font-bold text-center mb-2">
                    {achievement.achievementName}
                </h2>

                <p className="text-center text-muted-foreground mb-6">
                    {meta.description}
                </p>

                <p className="text-center text-accent uppercase tracking-wide text-sm mb-4">
                    {meta.category}
                </p>

                {/* Progress */}
                {meta.target && (
                    <p className="text-center mb-2">
                        Progress: {meta.progress}/{meta.target} ({meta.percentage}%)
                    </p>
                )}

                {meta.completed && (
                    <div className="text-center text-primary flex justify-center gap-2 mt-4">
                        <Trophy />
                        Completed
                    </div>
                )}
            </div>
        </div>
    );
}
