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
