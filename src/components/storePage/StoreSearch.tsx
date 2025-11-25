import {Search, SlidersHorizontal, Sparkles, TrendingUp, Users, Zap} from 'lucide-react'

interface StoreSearchProps {
    searchQuery: string
    setSearchQuery: (query: string) => void
    selectedGenre: string
    setSelectedGenre: (genre: string) => void
    selectedSort: string
    setSelectedSort: (sort: string) => void
}

const genres = [
    {id: 'all', label: 'All Games', icon: Sparkles},
    {id: 'strategy', label: 'Strategy', icon: SlidersHorizontal},
    {id: 'multiplayer', label: 'Multiplayer', icon: Users},
    {id: 'trending', label: 'Trending', icon: TrendingUp},
    {id: 'new', label: 'New Releases', icon: Zap},
]

const sortOptions = [
    {id: 'newest', label: 'Newest First'},
    {id: 'name', label: 'Name (A-Z)'},
    {id: 'price-low', label: 'Price: Low to High'},
    {id: 'price-high', label: 'Price: High to Low'},
    {id: 'popular', label: 'Most Popular'},
]

export default function StoreSearch({
                                        searchQuery,
                                        setSearchQuery,
                                        selectedGenre,
                                        setSelectedGenre,
                                        selectedSort,
                                        setSelectedSort
                                    }: StoreSearchProps) {
    return (
        <section className="mb-12 space-y-8">
            {/* Header */}
            <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Discover Amazing Games
                </h2>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    Browse our collection of exciting board games and find your next favorite
                </p>
            </div>

            {/* Search Bar */}
            <div className="relative group max-w-3xl mx-auto">
                {/* Animated glow effect */}
                <div
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-blue-500/30 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative">
                    <div
                        className="relative flex items-center gap-3 px-6 py-4 bg-slate-900/90 backdrop-blur-xl border-2 border-purple-500/30 group-hover:border-purple-500/60 rounded-2xl transition-all duration-300 shadow-2xl">
                        <Search size={24}
                                className="text-purple-400 flex-shrink-0 group-hover:scale-110 transition-transform"/>
                        <input
                            type="text"
                            placeholder="Search by game name, genre, or description..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-transparent text-lg placeholder:text-slate-500 focus:outline-none text-white"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="text-purple-400 hover:text-purple-300 transition-colors px-3 py-1 rounded-lg hover:bg-purple-500/10"
                            >
                                <span className="text-xl">×</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Filters and Sort */}
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
                {/* Genre Filter Pills */}
                <div className="flex flex-wrap gap-3">
                    {genres.map((genre) => {
                        const Icon = genre.icon
                        const isActive = selectedGenre === genre.id

                        return (
                            <button
                                key={genre.id}
                                onClick={() => setSelectedGenre(genre.id)}
                                className={`group relative px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                                    isActive
                                        ? 'bg-gradient-to-r from-purple-500 text-white shadow-lg shadow-purple-500/50 scale-105'
                                        : 'bg-slate-800/50 border-2 border-slate-700/50 text-slate-300 hover:border-purple-500/50 hover:text-white hover:scale-105'
                                }`}
                            >
                                {isActive && (
                                    <div
                                        className="absolute inset-0 bg-gradient-to-r from-purple-500 rounded-xl blur-lg opacity-50"></div>
                                )}
                                <Icon className={`w-4 h-4 ${isActive ? 'animate-pulse' : ''}`}/>
                                <span className="relative text-sm">{genre.label}</span>
                            </button>
                        )
                    })}
                </div>

                {/* Sort Dropdown */}
                <div className="relative group/sort">
                    <div
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl blur-md opacity-0 group-hover/sort:opacity-100 transition-opacity"></div>
                    <select
                        value={selectedSort}
                        onChange={(e) => setSelectedSort(e.target.value)}
                        className="relative appearance-none bg-slate-800/90 backdrop-blur-xl border-2 border-slate-700/50 hover:border-purple-500/50 rounded-xl px-5 py-2.5 pr-12 text-white font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all cursor-pointer shadow-lg min-w-[200px]"
                    >
                        {sortOptions.map((option) => (
                            <option key={option.id} value={option.id} className="bg-slate-800">
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <div
                        className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-purple-400">
                        <SlidersHorizontal className="w-5 h-5"/>
                    </div>
                </div>
            </div>

            {/* Active filters summary */}
            {(searchQuery || selectedGenre !== 'all') && (
                <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-sm text-slate-400 font-medium">Active filters:</span>
                    {searchQuery && (
                        <div
                            className="px-3 py-1.5 bg-purple-500/20 border border-purple-500/40 rounded-lg flex items-center gap-2 text-sm text-purple-300">
                            <span>Search: "{searchQuery}"</span>
                            <button
                                onClick={() => setSearchQuery('')}
                                className="hover:text-white transition-colors"
                            >
                                ×
                            </button>
                        </div>
                    )}
                    {selectedGenre !== 'all' && (
                        <div
                            className="px-3 py-1.5 bg-pink-500/20 border border-pink-500/40 rounded-lg flex items-center gap-2 text-sm text-pink-300">
                            <span>Genre: {genres.find(g => g.id === selectedGenre)?.label}</span>
                            <button
                                onClick={() => setSelectedGenre('all')}
                                className="hover:text-white transition-colors"
                            >
                                ×
                            </button>
                        </div>
                    )}
                    <button
                        onClick={() => {
                            setSearchQuery('')
                            setSelectedGenre('all')
                        }}
                        className="text-sm text-slate-400 hover:text-white transition-colors underline underline-offset-2"
                    >
                        Clear all
                    </button>
                </div>
            )}
        </section>
    )
}