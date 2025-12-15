import { toast } from "sonner";
import { Trophy } from "lucide-react";
import type { Achievement } from "../../model/achievement";

export function showAchievementToast(achievement: Achievement) {
    toast.custom(() => (
        <div className="glass-effect border border-primary/40 p-4 rounded-xl flex items-center gap-4">
            <img
                src={achievement.metadata.icon_url}
                alt={achievement.achievementName}
                className="w-12 h-12 rounded"
            />

            <div>
                <h4 className="font-bold text-white flex items-center gap-1">
                    <Trophy size={18} className="text-primary" />
                    Achievement Unlocked!
                </h4>
                <p className="text-sm text-muted-foreground">
                    {achievement.achievementName}
                </p>
            </div>
        </div>
    ));
}
