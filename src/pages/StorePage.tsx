"use client"

import {useMemo, useState} from "react"
import {ArrowUpDown, Gamepad2, Search, ShoppingCart} from "lucide-react"
import {useStoreCatalog} from "../hooks/useStoreCatalog.ts"

import {toast} from "sonner"
import type {StoreGame} from "../services/storeService"
import Footer from "../components/common/Footer.tsx";
import Navbar from "../components/common/Navbar.tsx";
import StoreGameCard from "../components/storePage/StoreGameCard.tsx";
import StoreGameModal from "../components/storePage/StoreGameModal.tsx";

type SortOption = "name" | "newest"
type CategoryOption = "all"

export default function StorePage() {
    const {data: games = [], isLoading, error} = useStoreCatalog()
    const [selectedGame, setSelectedGame] = useState<StoreGame | null>(null)
    const [searchTerm, setSearchTerm] = useState("")
    const [sortBy, setSortBy] = useState<SortOption>("newest")
    const [cartCount, setCartCount] = useState(0)

    // Filter and sort games
    const filteredGames = useMemo(() => {
        let result = games

        // Apply search
        if (searchTerm) {
            result = result.filter(
                (game) =>
                    game.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    game.description.toLowerCase().includes(searchTerm.toLowerCase()),
            )
        }

        // Apply sort
        switch (sortBy) {
            case "name":
                result.sort((a, b) => a.name.localeCompare(b.name))
                break
            case "newest":
                // Keep original order (newest from backend)
                break
        }

        return result
    }, [games, searchTerm, sortBy])

    const handleAddToCart = (game: StoreGame) => {
        setCartCount((prev) => prev + 1)
        toast.success(`${game.name} added to cart!`, {
            description: "Continue shopping or proceed to checkout",
        })
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="max-w-7xl mx-auto px-4 pt-24 pb-12">
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <ShoppingCart className="w-8 h-8 text-primary"/>
                            <h1 className="text-4xl font-bold text-foreground">Game Store</h1>
                        </div>
                        {cartCount > 0 && (
                            <div
                                className="flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/40 rounded-lg">
                                <ShoppingCart className="w-5 h-5 text-primary"/>
                                <span className="font-semibold text-primary">{cartCount} items</span>
                            </div>
                        )}
                    </div>

                    {/* Search and sort controls */}
                    <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                        {/* Search bar */}
                        <div className="flex-1 w-full md:max-w-md">
                            <div className="relative">
                                <Search
                                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"/>
                                <input
                                    type="text"
                                    placeholder="Search games..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-input border border-border rounded-lg pl-10 pr-4 py-2.5 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                                />
                            </div>
                        </div>

                        {/* Sort dropdown */}
                        <div className="relative">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value as SortOption)}
                                className="appearance-none bg-input border border-border rounded-lg px-4 py-2.5 pr-10 text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all cursor-pointer hover:border-primary font-medium"
                            >
                                <option value="newest">Newest First</option>
                                <option value="name">Name (A-Z)</option>
                            </select>
                            <ArrowUpDown
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none"/>
                        </div>
                    </div>

                    {/* Game count */}
                    <p className="text-muted-foreground text-sm mt-4">
                        {filteredGames.length} game{filteredGames.length !== 1 ? "s" : ""} available
                    </p>
                </div>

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
                        <Gamepad2 className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4"/>
                        <p className="text-xl text-muted-foreground">No games found</p>
                        <p className="text-sm text-muted-foreground mt-1">Try adjusting your search</p>
                    </div>
                ) : (
                    <div
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                        {filteredGames.map((game) => (
                            <StoreGameCard
                                key={game.gameId}
                                game={game}
                                onClick={() => setSelectedGame(game)}
                                onAddToCart={handleAddToCart}
                            />
                        ))}
                    </div>
                )}
            </main>

            {/* Game Modal */}
            {selectedGame && (
                <StoreGameModal game={selectedGame} onClose={() => setSelectedGame(null)}
                                onAddToCart={handleAddToCart}/>
            )}
            <Footer/>
        </div>
    )
}
