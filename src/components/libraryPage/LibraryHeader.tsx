import {Gamepad2, Grid3x3, List, Search, Trophy} from "lucide-react"

type SortOption = "name" | "date" | "favorites"
type ViewMode = "grid" | "list"

interface LibraryHeaderProps {
    searchTerm: string
    sortBy: SortOption
    viewMode: ViewMode
    onSearchChange: (value: string) => void
    onSortChange: (value: SortOption) => void
    onViewModeChange: (mode: ViewMode) => void
    onToggleStats: () => void
}

export default function LibraryHeader({
                                          searchTerm,
                                          sortBy,
                                          viewMode,
                                          onSearchChange,
                                          onSortChange,
                                          onViewModeChange,
                                          onToggleStats
                                      }: LibraryHeaderProps) {
    return (
        <div className="border-b border-white/10 bg-black/20 backdrop-blur-xl">
            <div className="max-w-[1800px] mx-auto px-6 py-6 pt-24">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Gamepad2 className="w-8 h-8 text-purple-400"/>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Your Library
                        </h1>
                    </div>

                    {/* Search */}
                    <div className="flex-1 max-w-2xl mx-8">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                            <input
                                type="text"
                                placeholder="Search your games..."
                                value={searchTerm}
                                onChange={(e) => onSearchChange(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                            />
                        </div>
                    </div>

                    {/* View controls */}
                    <div className="flex items-center gap-3">
                        <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
                            <button
                                onClick={() => onViewModeChange("grid")}
                                className={`p-2 rounded transition-all ${
                                    viewMode === "grid"
                                        ? "bg-purple-600 text-white"
                                        : "text-gray-400 hover:text-white"
                                }`}
                            >
                                <Grid3x3 className="w-4 h-4"/>
                            </button>
                            <button
                                onClick={() => onViewModeChange("list")}
                                className={`p-2 rounded transition-all ${
                                    viewMode === "list"
                                        ? "bg-purple-600 text-white"
                                        : "text-gray-400 hover:text-white"
                                }`}
                            >
                                <List className="w-4 h-4"/>
                            </button>
                        </div>

                        <select
                            value={sortBy}
                            onChange={(e) => onSortChange(e.target.value as SortOption)}
                            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="name">A-Z</option>
                            <option value="date">Recently Added</option>
                            <option value="favorites">Favorites</option>
                        </select>

                        <button
                            onClick={onToggleStats}
                            className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-2 transition-all"
                            title="Toggle stats"
                        >
                            <Trophy className="w-5 h-5 text-gray-300"/>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}