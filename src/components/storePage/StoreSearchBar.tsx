import {Search} from "lucide-react"

interface StoreSearchBarProps {
    searchTerm: string
    onSearchChange: (value: string) => void
    isVisible: boolean
}

export default function StoreSearchBar({searchTerm, onSearchChange, isVisible}: StoreSearchBarProps) {
    return (
        <div
            className={`relative group max-w-3xl mx-auto mb-8 transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
            {/* Animated glow effect */}
            <div
                className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
            />

            <div className="relative">
                <div
                    className="relative flex items-center gap-3 px-6 py-4 bg-background/90 backdrop-blur-xl border-2 border-primary/30 group-hover:border-primary/60 rounded-2xl transition-all duration-300 shadow-2xl">
                    <Search
                        size={24}
                        className="text-primary flex-shrink-0 group-hover:scale-110 transition-transform"
                    />
                    <input
                        type="text"
                        placeholder="Search by game name, genre, or description..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="w-full bg-transparent text-lg placeholder:text-muted-foreground focus:outline-none text-foreground"
                    />
                    {searchTerm && (
                        <button
                            onClick={() => onSearchChange('')}
                            className="text-primary hover:text-primary/80 transition-colors px-3 py-1 rounded-lg hover:bg-primary/10"
                        >
                            <span className="text-xl">×</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}