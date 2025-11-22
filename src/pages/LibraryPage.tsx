"use client"

import {useMemo, useState} from "react"
import {Filter, Search, Star} from "lucide-react"


import Navbar from "../components/common/Navbar.tsx";
import {useGames} from "../hooks/useGames.ts";
import GameCard from "../components/libraryPage/GameCard.tsx";
import GameModal from "../components/libraryPage/GameModal.tsx";
import Footer from "../components/common/Footer.tsx";
import type {Game} from "../model/game.ts";

type SortOption = "name" | "date" | "favorites"
type FilterOption = "all" | "favorites"

export default function LibraryPage() {
    const {data: games = [], isLoading, error} = useGames()
    const [selectedGame, setSelectedGame] = useState<Game | null>(null)
    const [searchTerm, setSearchTerm] = useState("")
    const [sortBy, setSortBy] = useState<SortOption>("name")
    const [filterBy, setFilterBy] = useState<FilterOption>("all")

    // Filter and sort games
    const filteredGames = useMemo(() => {
        let result = games

        // Apply filter
        if (filterBy === "favorites") {
            result = result.filter((game) => game.favourite)
        }

        // Apply search
        if (searchTerm) {
            result = result.filter((game) => game.name.toLowerCase().includes(searchTerm.toLowerCase()))
        }

        // Apply sort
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
    }, [games, searchTerm, sortBy, filterBy])

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="max-w-7xl mx-auto px-4 py-12">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">Your Library</h1>
                    <p className="text-muted-foreground text-lg">
                        {filteredGames.length} game{filteredGames.length !== 1 ? "s" : ""}
                    </p>
                </div>

                {/* Controls Section */}
                <div className="glass-effect rounded-xl p-6 mb-8 space-y-4">
                    {/* Search bar */}
                    <div className="relative">
                        <Search
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"/>
                        <input
                            type="text"
                            placeholder="Search games..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-input border border-border rounded-lg pl-10 pr-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                        />
                    </div>

                    {/* Filters and sorting */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        {/* Filter */}
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-muted-foreground mb-2">Filter</label>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setFilterBy("all")}
                                    className={`flex-1 px-4 py-2 rounded-lg transition-all font-medium ${
                                        filterBy === "all"
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-input border border-border text-foreground hover:border-primary"
                                    }`}
                                >
                                    <Filter className="w-4 h-4 inline mr-2"/>
                                    All Games
                                </button>
                                <button
                                    onClick={() => setFilterBy("favorites")}
                                    className={`flex-1 px-4 py-2 rounded-lg transition-all font-medium ${
                                        filterBy === "favorites"
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-input border border-border text-foreground hover:border-primary"
                                    }`}
                                >
                                    <Star className="w-4 h-4 inline mr-2"/>
                                    Favorites
                                </button>
                            </div>
                        </div>

                        {/* Sort */}
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-muted-foreground mb-2">Sort By</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value as SortOption)}
                                className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                            >
                                <option value="name">Name (A-Z)</option>
                                <option value="date">Recently Added</option>
                                <option value="favorites">Favorites First</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Games Grid */}
                {isLoading ? (
                    <div className="flex items-center justify-center py-24">
                        <div className="animate-spin">
                            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full"/>
                        </div>
                    </div>
                ) : error ? (
                    <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-6 text-center">
                        <p className="text-destructive font-medium">Failed to load games</p>
                        <p className="text-muted-foreground text-sm mt-1">Please try again later</p>
                    </div>
                ) : filteredGames.length === 0 ? (
                    <div className="text-center py-24">
                        <p className="text-xl text-muted-foreground">No games found</p>
                        <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters or search</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredGames.map((game) => (
                            <GameCard key={game.gameId} game={game} onClick={() => setSelectedGame(game)}/>
                        ))}
                    </div>
                )}
            </main>

            {/* Game Modal */}
            {selectedGame && (
                <GameModal
                    game={selectedGame}
                    onClose={() => setSelectedGame(null)}
                    onPlay={() => {
                        console.log("Playing game:", selectedGame.name)
                        setSelectedGame(null)
                        // Navigate to game or start game logic here
                    }}
                />
            )}
            <Footer/>
        </div>
    )
}
