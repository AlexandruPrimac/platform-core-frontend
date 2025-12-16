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


