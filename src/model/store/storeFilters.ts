/**
 * Available sort options for the store catalog
 */
export type SortOption = "name" | "price-low" | "price-high";

/**
 * Store filter state
 * Contains all active filter values
 */
export interface StoreFilterState {
    /** Current search term */
    searchTerm: string;

    /** Selected sort option */
    sortBy: SortOption;

    /** Selected genre filter (or "all" for no filter) */
    selectedGenre: string;

    /** Price range filter [min, max] */
    priceRange: [number, number];
}

/**
 * Store filter actions
 * All actions needed to modify filter state
 */
export interface StoreFilterActions {
    setSearchTerm: (term: string) => void;
    setSortBy: (sort: SortOption) => void;
    setSelectedGenre: (genre: string) => void;
    setPriceRange: (range: [number, number]) => void;
    resetFilters: () => void;
}

/**
 * Complete store filter hook return type
 * Combines state, actions, and computed values
 */
export interface StoreFiltersHook extends StoreFilterState, StoreFilterActions {
    /** List of available genres from catalog */
    availableGenres: string[];

    /** Maximum price in the catalog */
    maxPrice: number;

    /** Filtered and sorted games based on current state */
    filteredGames: any[]; // Replace 'any[]' with your StoreCatalogEntry[] type
}