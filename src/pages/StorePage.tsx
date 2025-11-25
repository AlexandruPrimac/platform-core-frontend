import {useMemo, useState} from "react"
import {Gamepad2, ShoppingCart} from "lucide-react"
import {useStoreCatalog} from "../hooks/useStoreCatalog.ts"
import {toast} from "sonner"
import type {StoreGame} from "../services/storeService"
import Footer from "../components/common/Footer.tsx"
import Navbar from "../components/common/Navbar.tsx"
import StoreGameCard from "../components/storePage/StoreGameCard.tsx"
import StoreGameModal from "../components/storePage/StoreGameModal.tsx"
import StoreSearch from "../components/storePage/StoreSearch.tsx"

export default function StorePage() {
    const {data: games = [], isLoading, error} = useStoreCatalog()
    const [selectedGame, setSelectedGame] = useState<StoreGame | null>(null)
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedGenre, setSelectedGenre] = useState("all")
    const [selectedSort, setSelectedSort] = useState("newest")
    const [cartCount, setCartCount] = useState(0)

    // Filter and sort games
    const filteredGames = useMemo(() => {
        let result = games

        // Apply search
        if (searchQuery) {
            result = result.filter(
                (game) =>
                    game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    game.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    game.genre?.toLowerCase().includes(searchQuery.toLowerCase())
            )
        }

        // Apply genre filter
        if (selectedGenre !== 'all') {
            result = result.filter(game =>
                game.genre?.toLowerCase() === selectedGenre.toLowerCase()
            )
        }

        // Apply sort
        switch (selectedSort) {
            case "name":
                result = [...result].sort((a, b) => a.name.localeCompare(b.name))
                break
            case "price-low":
                result = [...result].sort((a, b) =>
                    (a.price || 0) - (b.price || 0)
                )
                break
            case "price-high":
                result = [...result].sort((a, b) =>
                    (b.price || 0) - (a.price || 0)
                )
                break
            case "newest":
            default:
                // Keep original order (newest from backend)
                break
        }

        return result
    }, [games, searchQuery, selectedGenre, selectedSort])

    const handleAddToCart = (game: StoreGame) => {
        setCartCount((prev) => prev + 1)
        toast.success(`${game.name} added to cart!`, {
            description: "Continue shopping or proceed to checkout",
        })
    }

    return (
        <div className="bg-transparent">
            <Navbar/>

            <main className="max-w-7xl mx-auto px-4 pt-24 pb-12">
                {/* Header with cart */}
                <div className="flex items-center justify-between mb-12">

                    {cartCount > 0 && (
                        <div className="relative group">
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-purple-500 rounded-xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
                            <div
                                className="relative flex items-center gap-3 px-5 py-3 bg-slate-900 border-2 border-purple-500/50 rounded-xl shadow-xl">
                                <ShoppingCart className="w-5 h-5 text-purple-400"/>
                                <span className="font-bold text-white text-lg">{cartCount}</span>
                                <span className="text-slate-400 text-sm">items</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Search and Filters */}
                <StoreSearch
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    selectedGenre={selectedGenre}
                    setSelectedGenre={setSelectedGenre}
                    selectedSort={selectedSort}
                    setSelectedSort={setSelectedSort}
                />

                {/* Game count */}
                <div className="mb-6">
                    <p className="text-slate-400 text-sm">
                        Showing <span className="text-purple-400 font-semibold">{filteredGames.length}</span> game
                        {filteredGames.length !== 1 ? "s" : ""}
                    </p>
                </div>

                {/* Games Grid */}
                {isLoading ? (
                    <div className="flex items-center justify-center py-32">
                        <div className="relative">
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-purple-500 rounded-full blur-xl opacity-50"></div>
                            <div
                                className="relative w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
                        </div>
                    </div>
                ) : error ? (
                    <div
                        className="bg-red-500/10 border-2 border-red-500/30 rounded-2xl p-8 text-center backdrop-blur-xl">
                        <div
                            className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="text-3xl">⚠️</span>
                        </div>
                        <p className="text-red-400 font-bold text-lg">Failed to load games</p>
                        <p className="text-slate-400 text-sm mt-2">Please try again later</p>
                    </div>
                ) : filteredGames.length === 0 ? (
                    <div className="text-center py-32">
                        <div className="relative inline-block mb-6">
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-2xl"></div>
                            <Gamepad2 className="relative w-20 h-20 text-slate-600 mx-auto"/>
                        </div>
                        <p className="text-2xl font-bold text-slate-300 mb-2">No games found</p>
                        <p className="text-slate-500">Try adjusting your search or filters</p>
                    </div>
                ) : (
                    <div
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                        {filteredGames.map((game) => (
                            <StoreGameCard
                                key={game.id}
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
                <StoreGameModal
                    game={selectedGame}
                    onClose={() => setSelectedGame(null)}
                    onAddToCart={handleAddToCart}
                />
            )}

            <Footer/>
        </div>
    )
}