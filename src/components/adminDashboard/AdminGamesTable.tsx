import type {Game, GameStatus} from "../../model/games/gameRegistry"
import AdminGameRow from "./AdminGameRow"

interface AdminGamesTableProps {
    games?: Game[]
    isLoading: boolean
    onStatusChange: (id: string, status: GameStatus) => void
}

export default function AdminGamesTable({
                                            games,
                                            isLoading,
                                            onStatusChange,
                                        }: AdminGamesTableProps) {
    return (
        <div className="glass-effect rounded-2xl border border-white/10 overflow-hidden">
            <div className="p-6 border-b border-white/10">
                <h2 className="text-xl font-bold">
                    Game Registry Management
                </h2>
            </div>

            {isLoading ? (
                <div className="p-8 text-center">
                    Loading registry...
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-muted-foreground text-sm uppercase">
                        <tr>
                            <th className="px-6 py-4">Game</th>
                            <th className="px-6 py-4">Developer ID</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Approval</th>
                        </tr>
                        </thead>

                        <tbody className="divide-y divide-white/5">
                        {games?.map((game) => (
                            <AdminGameRow
                                key={game.id}
                                game={game}
                                onStatusChange={onStatusChange}
                            />
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}
