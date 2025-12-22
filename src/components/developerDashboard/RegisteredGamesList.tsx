import {Code2} from "lucide-react"
import type {Game} from "../../model/games/gameRegistry"
import RegisteredGameCard from "./RegisteredGameCard"

interface RegisteredGamesListProps {
    games?: Game[]
    isLoading: boolean
}

export default function RegisteredGamesList({
                                                games,
                                                isLoading,
                                            }: RegisteredGamesListProps) {
    return (
        <>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Code2 className="text-secondary"/>
                My Registered Games
            </h2>

            {isLoading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="grid gap-4">
                    {games?.length === 0 && (
                        <p className="text-muted-foreground italic">
                            No games registered yet.
                        </p>
                    )}

                    {games?.map((game) => (
                        <RegisteredGameCard key={game.id} game={game}/>
                    ))}
                </div>
            )}
        </>
    )
}
