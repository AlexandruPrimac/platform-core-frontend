import {useMemo} from "react";
import type {Game} from "../../model/games/game.ts";

/**
 * useLibraryStats Hook
 *
 * Custom hook that calculates library statistics.
 * Provides computed values for displaying library metrics.
 *
 * Features:
 * - Total games count
 * - Favorite games count
 * - Recent games (top 3)
 *
 * @param games - Array of all games in the library
 * @returns Computed library statistics
 */

export function useLibraryStats(games: Game[]) {
    /**
     * Calculate total number of games
     */
    const totalGames = games.length;

    /**
     * Calculate number of favorite games
     */
    const favoriteGames = useMemo(() => {
        return games.filter((game) => game.favourite).length;
    }, [games]);

    /**
     * Get 3 most recently purchased games
     */
    const recentGames = useMemo(() => {
        return [...games]
            .sort(
                (a, b) =>
                    new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime()
            )
            .slice(0, 3);
    }, [games]);

    return {
        totalGames,
        favoriteGames,
        recentGames,
    };
}