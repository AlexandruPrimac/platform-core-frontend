import {useMemo, useState} from "react";
import type {Game} from "../../model/games/game.ts";

/**
 * useLibraryFilters Hook
 *
 * Custom hook that manages filtering and sorting logic for the library.
 * Encapsulates state management and computed values for a cleaner component.
 *
 * Features:
 * - Search filtering
 * - Sort by name, date, or favorites
 * - Filter by favorites only
 * - Active filters count
 * - Reset filters functionality
 *
 * @param games - Array of all games in the library
 * @returns Filter state, setters, and computed values
 */

type SortOption = "name" | "date" | "favorites";

export function useLibraryFilters(games: Game[]) {
    // State management
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState<SortOption>("name");
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

    /**
     * Filter and sort games based on current filter state
     */
    const filteredGames = useMemo(() => {
        let result = [...games];

        // Apply favorites filter
        if (showFavoritesOnly) {
            result = result.filter((game) => game.favourite);
        }

        // Apply search filter
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            result = result.filter((game) =>
                game.name.toLowerCase().includes(searchLower)
            );
        }

        // Apply sorting
        switch (sortBy) {
            case "name":
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case "date":
                result.sort(
                    (a, b) =>
                        new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime()
                );
                break;
            case "favorites":
                result.sort((a, b) => (b.favourite ? 1 : 0) - (a.favourite ? 1 : 0));
                break;
        }

        return result;
    }, [games, searchTerm, sortBy, showFavoritesOnly]);

    /**
     * Calculate active filters count for badge display
     */
    const activeFiltersCount = showFavoritesOnly ? 1 : 0;

    /**
     * Reset all filters to default values
     */
    const clearFilters = () => {
        setShowFavoritesOnly(false);
        setSearchTerm("");
    };

    return {
        // State
        searchTerm,
        sortBy,
        showFavoritesOnly,

        // Setters
        setSearchTerm,
        setSortBy,
        setShowFavoritesOnly,

        // Computed values
        filteredGames,
        activeFiltersCount,

        // Actions
        clearFilters,
    };
}