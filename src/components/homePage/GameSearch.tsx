import {Search} from 'lucide-react'

interface GameSearchProps {
    searchQuery: string
    setSearchQuery: (query: string) => void
}

export default function GameSearch({searchQuery, setSearchQuery}: GameSearchProps) {
    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 relative" id="games">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-balance">
                    Find Your Next <span className="text-purple-400">Game</span>
                </h2>

                <div className="relative group mb-12">
                    <div
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl blur-lg group-hover:blur-xl transition-all opacity-75 group-hover:opacity-100"></div>
                    <div className="relative glass-effect rounded-xl p-1">
                        <div
                            className="flex items-center gap-3 px-5 py-4 bg-card rounded-lg border border-purple-400/30 group-hover:border-purple-400/60 transition-colors">
                            <Search size={24} className="text-purple-400 flex-shrink-0"/>
                            <input
                                type="text"
                                placeholder="Search games, filter by AI level, find friends..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-transparent text-lg placeholder:text-foreground/40 focus:outline-none text-foreground"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="text-purple-400 hover:text-purple-400/80 transition-colors px-2"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-3 justify-center">
                    {['All Games', 'AI Players', 'Multiplayer', 'New Games', 'Most Played'].map((filter) => (
                        <button
                            key={filter}
                            className={`px-4 py-2 rounded-full transition-all border ${
                                searchQuery === filter
                                    ? 'bg-purple-500 text-white border-purple-500'
                                    : 'border-border bg-card hover:border-purple-400/50 text-foreground hover:text-purple-400'
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    )
}
