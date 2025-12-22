import {ChevronDown, Grid3x3, List, Search, Trophy} from "lucide-react"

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
        <div className="max-w-7xl mx-auto px-6 py-8 pt-24">
            {/* Centered Header Section */}
            <div className="flex flex-col items-center text-center mb-8">
                <div className="flex items-center gap-4 mb-4">
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-balance">
                        <span
                            className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                            Your Library
                        </span>
                    </h1>
                </div>
                <p className="text-gray-400 text-lg max-w-2xl">
                    Browse and manage your game collection
                </p>
            </div>

            {/* Centered Controls Section */}
            <div className="flex flex-col items-center gap-6">
                {/* Search Bar */}
                <div className="relative group mb-6 w-full max-w-2xl">
                    <div
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl blur-lg group-hover:blur-xl transition-all opacity-75 group-hover:opacity-100"
                    ></div>
                    <div className="relative glass-effect rounded-2xl p-1">
                        <div
                            className="flex items-center gap-3 px-5 py-4 bg-white/5 rounded-xl border border-purple-400/30 group-hover:border-purple-400/60 transition-colors backdrop-blur-sm"
                        >
                            <Search size={20} className="text-purple-400 flex-shrink-0"/>
                            <input
                                type="text"
                                placeholder="Search your games..."
                                value={searchTerm}
                                onChange={(e) => onSearchChange(e.target.value)}
                                className="w-full bg-transparent text-white placeholder:text-gray-400 focus:outline-none"
                            />
                            {searchTerm && (
                                <button
                                    onClick={() => onSearchChange('')}
                                    className="text-purple-400 hover:text-purple-300 transition-colors px-2"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* View and Sort Controls */}
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    {/* View Toggle */}
                    <div className="flex bg-white/5 rounded-xl p-1 border border-white/10 backdrop-blur-sm">
                        <button
                            onClick={() => onViewModeChange("grid")}
                            className={`p-3 rounded-xl transition-all duration-300 ${
                                viewMode === "grid"
                                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                        >
                            <Grid3x3 className="w-5 h-5"/>
                        </button>
                        <button
                            onClick={() => onViewModeChange("list")}
                            className={`p-3 rounded-xl transition-all duration-300 ${
                                viewMode === "list"
                                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                        >
                            <List className="w-5 h-5"/>
                        </button>
                    </div>

                    {/* Sort Dropdown */}
                    <div className="relative group">
                        <select
                            value={sortBy}
                            onChange={(e) => onSortChange(e.target.value as SortOption)}
                            className="appearance-none bg-white/5 border border-white/10 rounded-xl pl-4 pr-10 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 cursor-pointer min-w-[160px]"
                        >
                            <option value="name" className="bg-gray-900 text-white">A-Z</option>
                            <option value="date" className="bg-gray-900 text-white">Recently Added</option>
                        </select>
                        <ChevronDown
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400 pointer-events-none transition-transform group-hover:rotate-180"/>
                    </div>

                    {/* Stats Button */}
                    <button
                        onClick={onToggleStats}
                        className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        title="View statistics"
                    >
                        <Trophy className="w-6 h-6 text-yellow-400 group-hover:text-yellow-300 transition-colors"/>
                    </button>
                </div>
            </div>
        </div>
    )
}