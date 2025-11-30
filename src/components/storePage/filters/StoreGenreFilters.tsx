import {Gamepad2} from "lucide-react"

interface StoreGenreFiltersProps {
    genres: string[]
    selectedGenre: string
    onGenreChange: (genre: string) => void
}

export default function StoreGenreFilters({genres, selectedGenre, onGenreChange}: StoreGenreFiltersProps) {
    return (
        <div className="flex flex-wrap gap-3">
            <button
                onClick={() => onGenreChange("all")}
                className={`group relative px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                    selectedGenre === "all"
                        ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/50 scale-105'
                        : 'bg-background/50 border-2 border-border/50 text-muted-foreground hover:border-primary/50 hover:text-foreground hover:scale-105'
                }`}
            >
                {selectedGenre === "all" && (
                    <div
                        className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl blur-lg opacity-50"
                    />
                )}
                <Gamepad2 className={`w-4 h-4 ${selectedGenre === "all" ? 'animate-pulse' : ''}`}/>
                <span className="relative text-sm">All Games</span>
            </button>

            {genres.map((genre) => {
                const isActive = selectedGenre === genre

                return (
                    <button
                        key={genre}
                        onClick={() => onGenreChange(genre)}
                        className={`group relative px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                            isActive
                                ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/50 scale-105'
                                : 'bg-background/50 border-2 border-border/50 text-muted-foreground hover:border-primary/50 hover:text-foreground hover:scale-105'
                        }`}
                    >
                        {isActive && (
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl blur-lg opacity-50"
                            />
                        )}
                        <span className="relative text-sm">{genre}</span>
                    </button>
                )
            })}
        </div>
    )
}