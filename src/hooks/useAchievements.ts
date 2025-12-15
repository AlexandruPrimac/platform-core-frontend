import {useQuery} from "@tanstack/react-query";
import {getAchievementsForPlayer} from "../services/achievementService";

export function useAchievements(playerId: string) {
    return useQuery({
        queryKey: ["achievements", playerId],
        queryFn: () => getAchievementsForPlayer(playerId),
        enabled: !!playerId
    });
}
