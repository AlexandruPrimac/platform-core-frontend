"use client"

import {useMemo, useState} from "react"
import {Gamepad2, Info, Search, ShoppingCart, SlidersHorizontal, Sparkles, Tag, X} from "lucide-react"
import {useAddToBasket, useGames} from "../hooks/storeHooks"
import Footer from "../components/common/Footer"
import {toast} from "sonner"
import Navbar from "../components/common/Navbar.tsx"
import {useScrollAnimation} from "../hooks/useScrollAnimation.ts"
import type {StoreCatalogEntry} from "../model/store.ts"

type SortOption = "name" | "price-low" | "price-high"

export default function NewStorePage() {
    const {data: games = [], isLoading} = useGames()
    const addToBasket = useAddToBasket()
    const {ref: headerRef, isVisible: headerVisible} = useScrollAnimation()
    const {ref: gamesRef, isVisible: gamesVisible} = useScrollAnimation()
    const [searchTerm, setSearchTerm] = useState("")
    const [sortBy, setSortBy] = useState<SortOption>("name")
    const [selectedGenre, setSelectedGenre] = useState<string>("all")
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 100])
    const [selectedGame, setSelectedGame] = useState<StoreCatalogEntry | null>(null)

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

    const hasActiveFilters = selectedGenre !== "all" || priceRange[0] > 0 || priceRange[1] < maxPrice || searchTerm

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <Navbar/>
                <main className="max-w-7xl mx-auto px-4 pt-24 pb-12">
                    <div className="flex flex-col items-center justify-center py-24 gap-4">
                        <div className="relative">
                            <div
                                className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin"/>
                            <Gamepad2
                                className="w-8 h-8 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
                        </div>
                        <p className="text-muted-foreground animate-pulse">Loading amazing games...</p>
                    </div>
                </main>
            </div>
        )
    }

    return (
        <div className="bg-transparent">
            <Navbar/>

            {/* Hero Section */}
            <div className="relative overflow-hidden">
                <main className="max-w-7xl mx-auto px-4 pt-32 pb-16 relative">
                    <div
                        ref={headerRef}
                        className={`text-center mb-12 transition-all duration-1000 ${
                            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                    >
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
                    <div
                        className={`relative group max-w-3xl mx-auto mb-8 transition-all duration-1000 delay-200 ${
                            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                    >
                        {/* Animated glow effect */}
                        <div
                            className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"/>

                        <div className="relative">
                            <div
                                className="relative flex items-center gap-3 px-6 py-4 bg-background/90 backdrop-blur-xl border-2 border-primary/30 group-hover:border-primary/60 rounded-2xl transition-all duration-300 shadow-2xl">
                                <Search size={24}
                                        className="text-primary flex-shrink-0 group-hover:scale-110 transition-transform"/>
                                <input
                                    type="text"
                                    placeholder="Search by game name, genre, or description..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-transparent text-lg placeholder:text-muted-foreground focus:outline-none text-foreground"
                                />
                                {searchTerm && (
                                    <button
                                        onClick={() => setSearchTerm('')}
                                        className="text-primary hover:text-primary/80 transition-colors px-3 py-1 rounded-lg hover:bg-primary/10"
                                    >
                                        <span className="text-xl">×</span>
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Filters and Sort */}
                    <div
                        className={`flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between transition-all duration-1000 delay-300 ${
                            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                    >
                        {/* Genre Filter Pills */}
                        <div className="flex flex-wrap gap-3">
                            <button
                                onClick={() => setSelectedGenre("all")}
                                className={`group relative px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                                    selectedGenre === "all"
                                        ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/50 scale-105'
                                        : 'bg-background/50 border-2 border-border/50 text-muted-foreground hover:border-primary/50 hover:text-foreground hover:scale-105'
                                }`}
                            >
                                {selectedGenre === "all" && (
                                    <div
                                        className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl blur-lg opacity-50"/>
                                )}
                                <Gamepad2 className={`w-4 h-4 ${selectedGenre === "all" ? 'animate-pulse' : ''}`}/>
                                <span className="relative text-sm">All Games</span>
                            </button>

                            {availableGenres.map((genre) => {
                                const isActive = selectedGenre === genre

                                return (
                                    <button
                                        key={genre}
                                        onClick={() => setSelectedGenre(genre)}
                                        className={`group relative px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                                            isActive
                                                ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/50 scale-105'
                                                : 'bg-background/50 border-2 border-border/50 text-muted-foreground hover:border-primary/50 hover:text-foreground hover:scale-105'
                                        }`}
                                    >
                                        {isActive && (
                                            <div
                                                className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl blur-lg opacity-50"/>
                                        )}
                                        <span className="relative text-sm">{genre}</span>
                                    </button>
                                )
                            })}
                        </div>

                        {/* Sort Dropdown */}
                        <div className="relative group/sort">
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl blur-md opacity-0 group-hover/sort:opacity-100 transition-opacity"/>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value as SortOption)}
                                className="relative appearance-none bg-background/90 backdrop-blur-xl border-2 border-border/50 hover:border-primary/50 rounded-xl px-5 py-2.5 pr-12 text-foreground font-semibold focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer shadow-lg min-w-[200px]"
                            >
                                <option value="name" className="bg-background">Sort: Name (A-Z)</option>
                                <option value="price-low" className="bg-background">Sort: Price (Low to High)</option>
                                <option value="price-high" className="bg-background">Sort: Price (High to Low)</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-primary">
                                <SlidersHorizontal className="w-5 h-5"/>
                            </div>
                        </div>
                    </div>

                    {/* Active filters summary */}
                    {hasActiveFilters && (
                        <div className="flex items-center gap-3 flex-wrap mt-6">
                            <span className="text-sm text-muted-foreground font-medium">Active filters:</span>
                            {searchTerm && (
                                <div
                                    className="px-3 py-1.5 bg-primary/20 border border-primary/40 rounded-lg flex items-center gap-2 text-sm text-primary">
                                    <span>Search: "{searchTerm}"</span>
                                    <button
                                        onClick={() => setSearchTerm('')}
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
                                        onClick={() => setSelectedGenre('all')}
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
                                        onClick={() => setPriceRange([0, maxPrice])}
                                        className="hover:text-primary-foreground transition-colors"
                                    >
                                        ×
                                    </button>
                                </div>
                            )}
                            <button
                                onClick={resetFilters}
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
                            >
                                Clear all
                            </button>
                        </div>
                    )}
                </main>
            </div>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 py-12">
                <div className="mb-8 flex items-center justify-between">
                    <p className="text-muted-foreground font-medium flex items-center gap-2">
                        <span className="text-2xl font-bold text-foreground">{filteredGames.length}</span>
                        <span>game{filteredGames.length !== 1 ? "s" : ""} found</span>
                    </p>

                    {/* Price Range Filter */}
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-foreground">Price Range:</span>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-primary">€{priceRange[0].toFixed(2)}</span>
                            <input
                                type="range"
                                min="0"
                                max={maxPrice}
                                value={priceRange[0]}
                                onChange={(e) => {
                                    const newMin = Math.min(Number(e.target.value), priceRange[1])
                                    setPriceRange([newMin, priceRange[1]])
                                }}
                                className="w-32 accent-primary h-2 rounded-lg appearance-none cursor-pointer"
                            />
                            <span className="text-sm font-bold text-accent">€{priceRange[1].toFixed(2)}</span>
                            <input
                                type="range"
                                min="0"
                                max={maxPrice}
                                value={priceRange[1]}
                                onChange={(e) => {
                                    const newMax = Math.max(Number(e.target.value), priceRange[0])
                                    setPriceRange([priceRange[0], newMax])
                                }}
                                className="w-32 accent-accent h-2 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>
                    </div>
                </div>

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
                    <div
                        ref={gamesRef}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        {filteredGames.map((game, index) => (
                            <div
                                key={game.id}
                                onClick={() => setSelectedGame(game)}
                                style={{
                                    transitionDelay: gamesVisible ? `${index * 30}ms` : "0ms",
                                }}
                                className={`group glass-effect border-2 border-border/50 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 ${
                                    gamesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                                }`}
                            >
                                <div
                                    className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                                    <img
                                        src={game.imageUrl || "/placeholder.svg?height=224&width=320&query=game"}
                                        alt={game.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div
                                        className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>

                                    {/* Price Badge */}
                                    <div className="absolute top-4 right-4">
                                        <div
                                            className="bg-background/90 backdrop-blur-sm border-2 border-primary/50 px-4 py-2 rounded-xl font-bold text-primary shadow-lg">
                                            {game.price === 0 ? "Free" : `€${game.price.toFixed(2)}`}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="mb-3">
                                        <span
                                            className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                                            {game.genre}
                                        </span>
                                    </div>

                                    <h3 className="font-bold text-foreground text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200 min-h-[3.5rem]">
                                        {game.name}
                                    </h3>

                                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4 min-h-[2.5rem]">
                                        {game.description}
                                    </p>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleAddToCart(game.id, game.name)
                                        }}
                                        disabled={addToBasket.isPending}
                                        className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 disabled:from-primary/50 disabled:to-accent/50 text-primary-foreground px-4 py-3.5 rounded-xl font-semibold transition-all duration-300 text-sm flex items-center justify-center gap-2 group/btn hover:shadow-lg hover:shadow-primary/30 active:scale-95 border-2 border-transparent hover:border-white/10"
                                    >
                                        <ShoppingCart
                                            className="w-4 h-4 group-hover/btn:scale-110 transition-transform"/>
                                        {addToBasket.isPending ? "Adding..." : game.price === 0 ? "Get Free" : "Add to Cart"}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* Game Modal */}
            {selectedGame && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-background/80 backdrop-blur-md animate-in fade-in duration-300"
                        onClick={() => setSelectedGame(null)}
                    />

                    {/* Modal Content */}
                    <div
                        className="relative z-10 bg-background border-2 border-primary/30 rounded-2xl overflow-hidden shadow-2xl max-w-4xl w-full animate-in zoom-in-95 slide-in-from-bottom-8 duration-500"
                        style={{
                            animation: 'modalSlideIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedGame(null)}
                            className="absolute top-4 right-4 z-20 p-2.5 bg-background/90 hover:bg-background border-2 border-border hover:border-primary rounded-xl transition-all shadow-lg"
                        >
                            <X className="w-5 h-5 text-foreground"/>
                        </button>

                        <div className="flex flex-col md:flex-row">
                            {/* Game Image */}
                            <div className="md:w-2/5 relative overflow-hidden">
                                <div
                                    className="aspect-[3/4] md:aspect-auto md:h-full relative bg-gradient-to-br from-primary/10 to-accent/10"
                                    style={{
                                        animation: 'imageSlideIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both'
                                    }}
                                >
                                    <img
                                        src={selectedGame.imageUrl || "/placeholder.svg?height=600&width=400&query=game"}
                                        alt={selectedGame.name}
                                        className="w-full h-full object-cover"
                                        style={{
                                            animation: 'imageZoom 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both'
                                        }}
                                    />
                                    <div
                                        className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"/>
                                </div>
                            </div>

                            {/* Game Info */}
                            <div className="flex-1 p-8 flex flex-col"
                                 style={{
                                     animation: 'contentSlideIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both'
                                 }}
                            >
                                <div className="mb-4"
                                     style={{
                                         animation: 'fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both'
                                     }}
                                >
                                    <span
                                        className="inline-block text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                                        {selectedGame.genre}
                                    </span>
                                </div>

                                <h2 className="text-4xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                                    style={{
                                        animation: 'fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.35s both'
                                    }}
                                >
                                    {selectedGame.name}
                                </h2>

                                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border"
                                     style={{
                                         animation: 'fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both'
                                     }}
                                >
                                    <div className="flex items-center gap-2">
                                        <Tag className="w-5 h-5 text-primary"/>
                                        <span className="text-3xl font-bold text-primary">
                                            {selectedGame.price === 0 ? "Free" : `€${selectedGame.price.toFixed(2)}`}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-6 mb-8 flex-1"
                                     style={{
                                         animation: 'fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.45s both'
                                     }}
                                >
                                    <div>
                                        <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                                            <Info className="w-4 h-4 text-primary"/>
                                            Description
                                        </h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {selectedGame.description}
                                        </p>
                                    </div>

                                    {selectedGame.rules && (
                                        <div>
                                            <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                                                <Gamepad2 className="w-4 h-4 text-primary"/>
                                                Rules
                                            </h3>
                                            <p className="text-muted-foreground leading-relaxed">
                                                {selectedGame.rules}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3 mt-auto"
                                     style={{
                                         animation: 'fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both'
                                     }}
                                >
                                    <button
                                        onClick={() => {
                                            handleAddToCart(selectedGame.id, selectedGame.name)
                                            setSelectedGame(null)
                                        }}
                                        disabled={addToBasket.isPending}
                                        className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 disabled:from-primary/50 disabled:to-accent/50 text-primary-foreground px-6 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 group border-2 border-transparent hover:border-white/10 shadow-lg hover:shadow-primary/30"
                                    >
                                        <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform"/>
                                        {addToBasket.isPending ? "Adding..." : selectedGame.price === 0 ? "Get Free" : "Add to Cart"}
                                    </button>
                                    <button
                                        onClick={() => setSelectedGame(null)}
                                        className="px-6 py-4 bg-input border-2 border-border hover:border-primary rounded-xl font-semibold text-foreground transition-all hover:bg-primary/5"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <Footer/>
        </div>
    )
}

// Add custom keyframe animations
const style = document.createElement('style');
style.textContent = `
    @keyframes modalSlideIn {
        from {
            opacity: 0;
            transform: scale(0.95) translateY(20px);
        }
        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }
    
    @keyframes imageSlideIn {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes imageZoom {
        from {
            transform: scale(1.1);
        }
        to {
            transform: scale(1);
        }
    }
    
    @keyframes contentSlideIn {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes fadeSlideUp {
        from {
            opacity: 0;
            transform: translateY(15px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);