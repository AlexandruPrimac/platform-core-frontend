import {CheckCircle, Power} from "lucide-react"
import type {Game, GameStatus} from "../../model/games/gameRegistry"

interface AdminGameRowProps {
    game: Game
    onStatusChange: (id: string, status: GameStatus) => void
}

export default function AdminGameRow({
                                         game,
                                         onStatusChange,
                                     }: AdminGameRowProps) {
    const isDisabled = game.status === "DISABLED"

    return (
        <tr className="hover:bg-white/5 transition-colors">
            <td className="px-6 py-4">
                <div className="font-bold text-white">{game.name}</div>
                <div className="text-xs text-muted-foreground">
                    {game.genre} • €{game.price}
                </div>
            </td>

            <td className="px-6 py-4 font-mono text-xs text-muted-foreground">
                {game.developerId}
            </td>

            <td className="px-6 py-4">
                <span
                    className={`px-2 py-1 rounded text-xs font-bold ${
                        game.status === "ACTIVE"
                            ? "bg-green-500/20 text-green-400"
                            : game.status === "DISABLED"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : "bg-red-500/20 text-red-400"
                    }`}
                >
                    {game.status === "DISABLED"
                        ? "PENDING / DISABLED"
                        : game.status}
                </span>
            </td>

            <td className="px-6 py-4">
                {isDisabled ? (
                    <button
                        onClick={() =>
                            onStatusChange(game.id, game.status)
                        }
                        className="flex items-center gap-2 px-3 py-1.5 bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-white rounded-lg transition-all text-xs font-bold"
                    >
                        <CheckCircle size={14}/>
                        APPROVE
                    </button>
                ) : (
                    <button
                        onClick={() =>
                            onStatusChange(game.id, game.status)
                        }
                        className="flex items-center gap-2 px-3 py-1.5 bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-all text-xs font-bold"
                    >
                        <Power size={14}/>
                        DISABLE
                    </button>
                )}
            </td>
        </tr>
    )
}
