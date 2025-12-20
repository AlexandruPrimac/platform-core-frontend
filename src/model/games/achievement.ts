export interface AchievementMetadata {
    description?: string;
    category?: string;
    progress?: number;
    target?: number;
    percentage?: number;
    completed: boolean;
    icon_url?: string;
    points?: number;
}

export interface Achievement {
    achievementId: string;
    achievementName: string;
    playerId: string;
    timestamp: string;
    metadata: AchievementMetadata;
}

export interface PlayerAchievement {
    achievementKey: string
    name: string
    description: string
    iconUrl?: string
    points: number
    unlocked: boolean
    currentProgress?: number | null
    targetValue?: number | null
    completedAt?: string | null
}

interface RarityInfo {
    name: string
    color: string
    bg: string
}

export function getRarity(points: number): RarityInfo {
    if (points >= 100) {
        return {
            name: "Legendary",
            color: "text-yellow-400",
            bg: "bg-yellow-400/10"
        }
    }
    if (points >= 50) {
        return {
            name: "Epic",
            color: "text-purple-400",
            bg: "bg-purple-400/10"
        }
    }
    if (points >= 25) {
        return {
            name: "Rare",
            color: "text-blue-400",
            bg: "bg-blue-400/10"
        }
    }
    return {
        name: "Common",
        color: "text-gray-400",
        bg: "bg-gray-400/10"
    }
}

