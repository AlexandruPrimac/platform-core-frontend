"use client"

import {useMemo, useState} from "react"
import {Filter, Gamepad2} from "lucide-react"
import {useGames} from "../hooks/useGames.ts"
import GameModal from "../components/libraryPage/GameModal.tsx"
import Navbar from "../components/common/Navbar.tsx"
import Footer from "../components/common/Footer.tsx"

import LibraryHeader from "../components/libraryPage/LibraryHeader.tsx"
import GamesListView from "../components/libraryPage/GamesListView.tsx"

import type {Game} from "../model/game.ts"
import FilterSidebar from "../components/libraryPage/FiltersSideBar.tsx";
import GamesGridView from "../components/libraryPage/GameGridView.tsx";
import StatsSidebar from "../components/libraryPage/StatsSideBar.tsx";

type SortOption = "name" | "date" | "favorites"
type ViewMode = "grid" | "list"

export default function EnhancedLibraryPage() {
    const {data: games = [], isLoading, error} = useGames()
    const [selectedGame, setSelectedGame] = useState<Game | null>(null)
    const [searchTerm, setSearchTerm] = useState("")
    const [sortBy, setSortBy] = useState<SortOption>("name")
    const [viewMode, setViewMode] = useState<ViewMode>("grid")
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [statsOpen, setStatsOpen] = useState(true)

    const filteredGames = useMemo(() => {
        let result = [...games]

        if (showFavoritesOnly) {
            result = result.filter(game => game.favourite)
        }

        if (searchTerm) {
            result = result.filter(game =>
                game.name.toLowerCase().includes(searchTerm.toLowerCase())
            )
        }

        switch (sortBy) {
            case "name":
                result.sort((a, b) => a.name.localeCompare(b.name))
                break
            case "date":
                result.sort((a, b) => new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime())
                break
            case "favorites":
                result.sort((a, b) => (b.favourite ? 1 : 0) - (a.favourite ? 1 : 0))
                break
        }

        return result
    }, [games, searchTerm, sortBy, showFavoritesOnly])

    const clearFilters = () => {
        setShowFavoritesOnly(false)
        setSearchTerm("")
    }

    const activeFiltersCount = showFavoritesOnly ? 1 : 0

    // Library stats
    const favoriteGames = games.filter(game => game.favourite).length
    const totalGames = games.length

    const recentGames = useMemo(() => {
        return [...games]
            .sort((a, b) => new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime())
            .slice(0, 3)
    }, [games])

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
            <Navbar/>

            <LibraryHeader
                searchTerm={searchTerm}
                sortBy={sortBy}
                viewMode={viewMode}
                onSearchChange={setSearchTerm}
                onSortChange={setSortBy}
                onViewModeChange={setViewMode}
                onToggleStats={() => setStatsOpen(!statsOpen)}
            />

            <div className="max-w-[1800px] mx-auto px-6 py-6 flex gap-6">
                {/* Left Sidebar - Filters */}
                <FilterSidebar
                    isOpen={sidebarOpen}
                    showFavoritesOnly={showFavoritesOnly}
                    selectedGenres={[]}
                    selectedPlayers={[]}
                    genres={[]}
                    playerOptions={[]}
                    activeFiltersCount={activeFiltersCount}
                    onToggleFavorites={() => setShowFavoritesOnly(!showFavoritesOnly)}
                    onToggleGenre={() => {
                    }}
                    onTogglePlayers={() => {
                    }}
                    onClearFilters={clearFilters}
                />

                {/* Main Content */}
                <div className="flex-1 min-w-0">
                    {/* Stats Bar */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-2 transition-all"
                            >
                                <Filter className="w-5 h-5 text-gray-300"/>
                            </button>
                            <p className="text-gray-300">
                                <span className="text-2xl font-bold text-white">{filteredGames.length}</span>
                                <span className="ml-2">game{filteredGames.length !== 1 ? "s" : ""}</span>
                            </p>
                        </div>
                    </div>

                    {/* Games Grid/List */}
                    {isLoading ? (
                        <div className="flex items-center justify-center py-24">
                            <div className="animate-spin">
                                <div
                                    className="w-12 h-12 border-4 border-purple-600/30 border-t-purple-600 rounded-full"/>
                            </div>
                        </div>
                    ) : error ? (
                        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6 text-center">
                            <p className="text-red-400 font-medium">Failed to load games</p>
                            <p className="text-gray-400 text-sm mt-1">Please try again later</p>
                        </div>
                    ) : filteredGames.length === 0 ? (
                        <div className="text-center py-24 bg-white/5 rounded-2xl border border-white/10">
                            <Gamepad2 className="w-16 h-16 text-gray-600 mx-auto mb-4"/>
                            <p className="text-xl text-gray-300 mb-2">No games found</p>
                            <p className="text-sm text-gray-500">Try adjusting your filters</p>
                        </div>
                    ) : viewMode === "grid" ? (
                        <GamesGridView games={filteredGames} onGameClick={setSelectedGame}/>
                    ) : (
                        <GamesListView games={filteredGames} onGameClick={setSelectedGame}/>
                    )}
                </div>

                {/* Right Sidebar - Library Stats */}
                <StatsSidebar
                    isOpen={statsOpen}
                    totalGames={totalGames}
                    favoriteGames={favoriteGames}
                    recentGames={recentGames}
                    onGameClick={setSelectedGame}
                />
            </div>

            {/* Game Modal */}
            {selectedGame && (
                <GameModal
                    game={selectedGame}
                    onClose={() => setSelectedGame(null)}
                    onPlay={() => {
                        console.log("Playing game:", selectedGame.name)
                        setSelectedGame(null)
                    }}
                />
            )}

            <Footer/>
        </div>
    )
}