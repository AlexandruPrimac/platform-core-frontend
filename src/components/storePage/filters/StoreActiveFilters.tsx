interface StoreActiveFiltersProps {
    searchTerm: string
    selectedGenre: string
    priceRange: [number, number]
    maxPrice: number
    onClearSearch: () => void
    onClearGenre: () => void
    onClearPrice: () => void
    onClearAll: () => void
}

export default function StoreActiveFilters({
                                               searchTerm,
                                               selectedGenre,
                                               priceRange,
                                               maxPrice,
                                               onClearSearch,
                                               onClearGenre,
                                               onClearPrice,
                                               onClearAll
                                           }: StoreActiveFiltersProps) {
    const hasActiveFilters = selectedGenre !== "all" || priceRange[0] > 0 || priceRange[1] < maxPrice || searchTerm

    if (!hasActiveFilters) return null

    return (
        <div className="flex items-center gap-3 flex-wrap mt-6">
            <span className="text-sm text-muted-foreground font-medium">Active filters:</span>

            {searchTerm && (
                <div
                    className="px-3 py-1.5 bg-primary/20 border border-primary/40 rounded-lg flex items-center gap-2 text-sm text-primary">
                    <span>Search: "{searchTerm}"</span>
                    <button
                        onClick={onClearSearch}
                        className="hover:text-primary-foreground transition-colors"
                    >
                        ×
                    </button>
                </div>
            )}

            {selectedGenre !== 'all' && (
                <div
                    className="px-3 py-1.5 bg-accent/20 border border-accent/40 rounded-lg flex items-center gap-2 text-sm text-accent">
                    <span>Genre: {selectedGenre}</span>
                    <button
                        onClick={onClearGenre}
                        className="hover:text-accent-foreground transition-colors"
                    >
                        ×
                    </button>
                </div>
            )}

            {(priceRange[0] > 0 || priceRange[1] < maxPrice) && (
                <div
                    className="px-3 py-1.5 bg-primary/20 border border-primary/40 rounded-lg flex items-center gap-2 text-sm text-primary">
                    <span>Price: €{priceRange[0]} - €{priceRange[1]}</span>
                    <button
                        onClick={onClearPrice}
                        className="hover:text-primary-foreground transition-colors"
                    >
                        ×
                    </button>
                </div>
            )}

            <button
                onClick={onClearAll}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
            >
                Clear all
            </button>
        </div>
    )
}