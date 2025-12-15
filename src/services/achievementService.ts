import {api} from "./api"

export interface AchievementDTO {
    achievementId: string;
    achievementName: string;
    playerId: string;
    timestamp: string;
    progress?: number;
    metadata: {
        description?: string;
        category?: string;
        progress?: number;
        target?: number;
        percentage?: number;
        completed: boolean;
        icon_url?: string;
        points?: number;
    };
}

export async function getAchievementsForPlayer(playerId: string) {
    try {
        const res = await api.get(`/players/${playerId}/achievements`);
        return res.data as AchievementDTO[];
    } catch (e) {
        console.error("Failed to fetch achievements", e);
        return [];
    }
}
