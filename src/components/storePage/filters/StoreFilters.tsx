/**
 * StoreFilters Component
 *
 * Container for all store filtering options including:
 * - Genre filters
 * - Sort dropdown
 * - Active filters display
 */
import type {StoreFilterState} from "../../../model/store/storeFilters.ts";
import StoreGenreFilters from "./StoreGenreFilters.tsx";
import StoreSortDropdown from "./StoreDropDown.tsx";
import StoreActiveFilters from "./StoreActiveFilters.tsx";


interface StoreFiltersProps {
    filterState: StoreFilterState;
    availableGenres: string[];
    maxPrice: number;
    onSearchChange: (term: string) => void;
    onSortChange: (sort: StoreFilterState["sortBy"]) => void;
    onGenreChange: (genre: string) => void;
    onPriceChange: (range: [number, number]) => void;
    onResetFilters: () => void;
}

export default function StoreFilters({
                                         filterState,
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
                    selectedGenre={filterState.selectedGenre}
                    onGenreChange={onGenreChange}
                />

                <StoreSortDropdown
                    sortBy={filterState.sortBy}
                    onSortChange={onSortChange}
                />
            </div>

            {/* Active Filters */}
            <StoreActiveFilters
                searchTerm={filterState.searchTerm}
                selectedGenre={filterState.selectedGenre}
                priceRange={filterState.priceRange}
                maxPrice={maxPrice}
                onClearSearch={() => onSearchChange("")}
                onClearGenre={() => onGenreChange("all")}
                onClearPrice={() => onPriceChange([0, maxPrice])}
                onClearAll={onResetFilters}
            />
        </div>
    );
}