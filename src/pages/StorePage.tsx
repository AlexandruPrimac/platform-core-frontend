import {useMemo, useState} from "react"
import {Gamepad2, ShoppingCart, Sparkles} from "lucide-react"
import {useAddToBasket} from "../hooks/useStore.ts"
import {useActiveGames} from "../hooks/useGameRegistry.ts"
import {toast} from "sonner"
import Navbar from "../components/common/Navbar"
import Footer from "../components/common/Footer"
import LoadingState from "../components/common/LoadingState"
import type {StoreCatalogEntry} from "../model/store"
import StoreSearchBar from "../components/storePage/StoreSearchBar.tsx"
import StoreGenreFilters from "../components/storePage/filters/StoreGenreFilters.tsx"
import StoreSortDropdown from "../components/storePage/filters/StoreDropDown.tsx"
import StoreActiveFilters from "../components/storePage/filters/StoreActiveFilters.tsx"
import StorePriceRange from "../components/storePage/filters/StorePriceRange.tsx"
import StoreGameModal from "../components/storePage/StoreModal.tsx"
import StoreGameCard from "../components/storePage/StoreGameCard.tsx"
import {ChatbotFloatingButton} from "../components/common/ChatBotFloatingButton.tsx";

type SortOption = "name" | "price-low" | "price-high"

export default function StorePage() {
    //  Use active games (public) instead of all games (admin)
    const {data: games = [], isLoading} = useActiveGames()
    const addToBasket = useAddToBasket()

    // State management
    const [searchTerm, setSearchTerm] = useState("")
    const [sortBy, setSortBy] = useState<SortOption>("name")
    const [selectedGenre, setSelectedGenre] = useState<string>("all")
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 100])
    const [selectedGame, setSelectedGame] = useState<StoreCatalogEntry | null>(null)

    // Computed values
    const availableGenres = useMemo(() => {
        return Array.from(new Set(games.map((g) => g.genre))).sort()
    }, [games])

    const maxPrice = useMemo(() => {
        return games.length > 0 ? Math.max(...games.map((g) => g.price)) : 100
    }, [games])

    const filteredGames = useMemo(() => {
        let result = games

        if (searchTerm) {
            result = result.filter(
                (game) =>
                    game.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    game.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    game.genre.toLowerCase().includes(searchTerm.toLowerCase())
            )
        }

        if (selectedGenre !== "all") {
            result = result.filter((game) => game.genre === selectedGenre)
        }

        result = result.filter((game) => game.price >= priceRange[0] && game.price <= priceRange[1])

        switch (sortBy) {
            case "name":
                result.sort((a, b) => a.name.localeCompare(b.name))
                break
            case "price-low":
                result.sort((a, b) => a.price - b.price)
                break
            case "price-high":
                result.sort((a, b) => b.price - a.price)
                break
        }

        return result
    }, [games, searchTerm, sortBy, selectedGenre, priceRange])

    // Event handlers
    const handleAddToCart = (gameId: string, gameName: string) => {
        addToBasket.mutate(gameId)
        toast.success(`${gameName} added to cart!`, {
            description: "Continue shopping or proceed to checkout",
            icon: <ShoppingCart className="w-4 h-4"/>,
        })
    }

    const resetFilters = () => {
        setSelectedGenre("all")
        setPriceRange([0, maxPrice])
        setSearchTerm("")
    }

    // Loading state
    if (isLoading) {
        return <LoadingState message="Loading amazing games...."/>
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            {/* Hero Section */}
            <div className="relative overflow-hidden">
                <main className="max-w-7xl mx-auto px-4 pt-32 pb-16 relative">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <div
                            className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                            <Sparkles className="w-4 h-4 text-primary animate-pulse"/>
                            <span className="text-sm font-medium text-primary">New releases every week</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-balance">
                            <span
                                className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                                Discover Amazing Games
                            </span>
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Browse our collection of exciting games and find your next favorite
                        </p>
                    </div>

                    {/* Search Bar */}
                    <StoreSearchBar
                        searchTerm={searchTerm}
                        onSearchChange={setSearchTerm}
                        isVisible={true}
                    />

                    {/* Filters and Sort */}
                    <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
                        <StoreGenreFilters
                            genres={availableGenres}
                            selectedGenre={selectedGenre}
                            onGenreChange={setSelectedGenre}
                        />

                        <StoreSortDropdown
                            sortBy={sortBy}
                            onSortChange={setSortBy}
                        />
                    </div>

                    {/* Active Filters */}
                    <StoreActiveFilters
                        searchTerm={searchTerm}
                        selectedGenre={selectedGenre}
                        priceRange={priceRange}
                        maxPrice={maxPrice}
                        onClearSearch={() => setSearchTerm('')}
                        onClearGenre={() => setSelectedGenre('all')}
                        onClearPrice={() => setPriceRange([0, maxPrice])}
                        onClearAll={resetFilters}
                    />
                </main>
            </div>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 py-12">
                {/* Results Header */}
                <div className="mb-8 flex items-center justify-between">
                    <p className="text-muted-foreground font-medium flex items-center gap-2">
                        <span className="text-2xl font-bold text-foreground">{filteredGames.length}</span>
                        <span>game{filteredGames.length !== 1 ? "s" : ""} found</span>
                    </p>

                    <StorePriceRange
                        priceRange={priceRange}
                        maxPrice={maxPrice}
                        onPriceChange={setPriceRange}
                    />
                </div>

                {/* Games Grid or Empty State */}
                {filteredGames.length === 0 ? (
                    <div className="text-center py-32">
                        <div className="mb-6 flex justify-center">
                            <div className="relative">
                                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"/>
                                <Gamepad2 className="w-20 h-20 text-primary/60 relative animate-bounce"/>
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">No games found</h3>
                        <p className="text-muted-foreground">Try adjusting your search or filters</p>
                        <button
                            onClick={resetFilters}
                            className="mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all"
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredGames.map((game, index) => (
                            <StoreGameCard
                                key={game.id}
                                game={game}
                                index={index}
                                isVisible={true}
                                isAddingToCart={addToBasket.isPending}
                                onCardClick={() => setSelectedGame(game)}
                                onAddToCart={(e: { stopPropagation: () => void }) => {
                                    e.stopPropagation()
                                    handleAddToCart(game.id, game.name)
                                }}
                            />
                        ))}
                    </div>
                )}
            </main>

            {/* Game Modal */}
            {selectedGame && (
                <StoreGameModal
                    game={selectedGame}
                    isAddingToCart={addToBasket.isPending}
                    onClose={() => setSelectedGame(null)}
                    onAddToCart={() => {
                        handleAddToCart(selectedGame.id, selectedGame.name)
                        setSelectedGame(null)
                    }}
                />
            )}

            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    )
}