/**
 * Metadata attached to an achievement
 * Used mainly for UI display and progress tracking
 */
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

/**
 * Raw achievement event returned from backend
 * Used in game summaries and session stats
 */
export interface Achievement {
    achievementId: string;
    achievementName: string;
    playerId: string;
    timestamp: string;
    metadata: AchievementMetadata;
}

/**
 * Normalized player achievement model
 * Used in achievement lists, progress views, and dashboards
 */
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

/**
 * UI metadata for achievement rarity
 */
interface RarityInfo {
    name: string
    color: string
    bg: string
}

/**
 * Resolve achievement rarity based on point value
 * Used for badges, colors, and visual emphasis
 */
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

