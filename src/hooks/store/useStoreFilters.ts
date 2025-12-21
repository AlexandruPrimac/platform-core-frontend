import {useMemo, useState} from "react";
import type {StoreCatalogEntry} from "../../model/store/store.ts";
import type {SortOption, StoreFiltersHook} from "../../model/store/storeFilters.ts";

/**
 * useStoreFilters Hook
 *
 * Custom hook that manages all filtering and sorting logic for the store.
 * Encapsulates state management and computed values for a cleaner component.
 *
 * Features:
 * - Search filtering
 * - Genre filtering
 * - Price range filtering
 * - Multiple sort options
 * - Reset filters functionality
 *
 * @param games - Array of all available games
 * @returns Filter state, setters, and computed values
 */

export function useStoreFilters(games: StoreCatalogEntry[]): StoreFiltersHook {
    // State management
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState<SortOption>("name");
    const [selectedGenre, setSelectedGenre] = useState<string>("all");
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);

    /**
     * Get list of unique genres from all games
     */
    const availableGenres = useMemo(() => {
        return Array.from(new Set(games.map((g) => g.genre))).sort();
    }, [games]);

    /**
     * Calculate maximum price from all games
     */
    const maxPrice = useMemo(() => {
        return games.length > 0 ? Math.max(...games.map((g) => g.price)) : 100;
    }, [games]);

    /**
     * Filter and sort games based on current filter state
     */
    const filteredGames = useMemo(() => {
        let result = [...games];

        // Apply search filter
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            result = result.filter(
                (game) =>
                    game.name.toLowerCase().includes(searchLower) ||
                    game.description.toLowerCase().includes(searchLower) ||
                    game.genre.toLowerCase().includes(searchLower)
            );
        }

        // Apply genre filter
        if (selectedGenre !== "all") {
            result = result.filter((game) => game.genre === selectedGenre);
        }

        // Apply price range filter
        result = result.filter(
            (game) => game.price >= priceRange[0] && game.price <= priceRange[1]
        );

        // Apply sorting
        switch (sortBy) {
            case "name":
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case "price-low":
                result.sort((a, b) => a.price - b.price);
                break;
            case "price-high":
                result.sort((a, b) => b.price - a.price);
                break;
        }

        return result;
    }, [games, searchTerm, sortBy, selectedGenre, priceRange]);

    /**
     * Reset all filters to default values
     */
    const resetFilters = () => {
        setSelectedGenre("all");
        setPriceRange([0, maxPrice]);
        setSearchTerm("");
    };

    return {
        // State
        searchTerm,
        sortBy,
        selectedGenre,
        priceRange,

        // Setters
        setSearchTerm,
        setSortBy,
        setSelectedGenre,
        setPriceRange,

        // Computed values
        availableGenres,
        maxPrice,
        filteredGames,

        // Actions
        resetFilters,
    };
}