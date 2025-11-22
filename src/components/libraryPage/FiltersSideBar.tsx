import {Filter, Star, Users} from "lucide-react"

interface FilterSidebarProps {
    isOpen: boolean
    showFavoritesOnly: boolean
    selectedGenres: string[]
    selectedPlayers: string[]
    genres: string[]
    playerOptions: string[]
    activeFiltersCount: number
    onToggleFavorites: () => void
    onToggleGenre: (genre: string) => void
    onTogglePlayers: (players: string) => void
    onClearFilters: () => void
}

export default function FilterSidebar({
                                          isOpen,
                                          showFavoritesOnly,
                                          selectedGenres,
                                          selectedPlayers,
                                          genres,
                                          playerOptions,
                                          activeFiltersCount,
                                          onToggleFavorites,
                                          onToggleGenre,
                                          onTogglePlayers,
                                          onClearFilters
                                      }: FilterSidebarProps) {
    return (
        <div className={`${isOpen ? 'w-80' : 'w-0'} transition-all duration-300 overflow-hidden flex-shrink-0`}>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sticky top-24 space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Filter className="w-5 h-5 text-purple-400"/>
                        <h2 className="text-lg font-semibold text-white">Filters</h2>
                        {activeFiltersCount > 0 && (
                            <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
                {activeFiltersCount}
              </span>
                        )}
                    </div>
                    {activeFiltersCount > 0 && (
                        <button
                            onClick={onClearFilters}
                            className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                        >
                            Clear all
                        </button>
                    )}
                </div>

                {/* Favorites Toggle */}
                <div>
                    <button
                        onClick={onToggleFavorites}
                        className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                            showFavoritesOnly
                                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                                : "bg-white/5 text-gray-300 hover:bg-white/10"
                        }`}
                    >
                        <div className="flex items-center gap-2">
                            <Star className={`w-5 h-5 ${showFavoritesOnly ? "fill-yellow-400 text-yellow-400" : ""}`}/>
                            <span className="font-medium">Favorites Only</span>
                        </div>
                    </button>
                </div>

                {/* Genre Filter */}
                {genres.length > 0 && (
                    <div>
                        <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">Genre</h3>
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                            {genres.map(genre => (
                                <button
                                    key={genre}
                                    onClick={() => onToggleGenre(genre)}
                                    className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                                        selectedGenres.includes(genre)
                                            ? "bg-purple-600 text-white"
                                            : "bg-white/5 text-gray-300 hover:bg-white/10"
                                    }`}
                                >
                                    {genre}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Players Filter */}
                {playerOptions.length > 0 && (
                    <div>
                        <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3 flex items-center gap-2">
                            <Users className="w-4 h-4"/>
                            Players
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                            {playerOptions.map(players => (
                                <button
                                    key={players}
                                    onClick={() => onTogglePlayers(players)}
                                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                                        selectedPlayers.includes(players)
                                            ? "bg-purple-600 text-white"
                                            : "bg-white/5 text-gray-300 hover:bg-white/10"
                                    }`}
                                >
                                    {players}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}