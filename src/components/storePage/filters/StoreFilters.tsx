import StoreGenreFilters from "./StoreGenreFilters.tsx";
import StoreSortDropdown from "./StoreDropDown.tsx";
import StoreActiveFilters from "./StoreActiveFilters.tsx";

/**
 * StoreFilters Component
 *
 * Container for all store filtering options including:
 * - Genre filters
 * - Sort dropdown
 * - Active filters display
 */

type SortOption = "name" | "price-low" | "price-high";

interface StoreFiltersProps {
    searchTerm: string;
    sortBy: SortOption;
    selectedGenre: string;
    priceRange: [number, number];
    availableGenres: string[];
    maxPrice: number;
    onSearchChange: (term: string) => void;
    onSortChange: (sort: SortOption) => void;
    onGenreChange: (genre: string) => void;
    onPriceChange: (range: [number, number]) => void;
    onResetFilters: () => void;
}

export default function StoreFilters({
                                         searchTerm,
                                         sortBy,
                                         selectedGenre,
                                         priceRange,
                                         availableGenres,
                                         maxPrice,
                                         onSearchChange,
                                         onSortChange,
                                         onGenreChange,
                                         onPriceChange,
                                         onResetFilters,
                                     }: StoreFiltersProps) {
    return (
        <div className="max-w-7xl mx-auto px-4">
            {/* Filters and Sort */}
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-6">
                <StoreGenreFilters
                    genres={availableGenres}
                    selectedGenre={selectedGenre}
                    onGenreChange={onGenreChange}
                />

                <StoreSortDropdown sortBy={sortBy} onSortChange={onSortChange}/>
            </div>

            {/* Active Filters */}
            <StoreActiveFilters
                searchTerm={searchTerm}
                selectedGenre={selectedGenre}
                priceRange={priceRange}
                maxPrice={maxPrice}
                onClearSearch={() => onSearchChange("")}
                onClearGenre={() => onGenreChange("all")}
                onClearPrice={() => onPriceChange([0, maxPrice])}
                onClearAll={onResetFilters}
            />
        </div>
    );
}