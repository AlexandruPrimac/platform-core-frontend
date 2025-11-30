import {Gamepad2, Star, Target, TrendingUp, Trophy} from "lucide-react"
import type {Game} from "../../model/game.ts"

interface StatsSidebarProps {
    isOpen: boolean
    totalGames: number
    favoriteGames: number
    recentGames: Game[]
    onGameClick: (game: Game) => void
}

export default function StatsSidebar({
                                         isOpen,
                                         totalGames,
                                         favoriteGames,
                                         recentGames,
                                         onGameClick
                                     }: StatsSidebarProps) {
    return (
        <div className={`${isOpen ? 'w-80' : 'w-0'} transition-all duration-300 overflow-hidden flex-shrink-0`}>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sticky top-24 space-y-6">
                <div className="flex items-center gap-2 mb-4">
                    <Trophy className="w-5 h-5 text-purple-400"/>
                    <h2 className="text-lg font-semibold text-white">Library at a Glance</h2>
                </div>

                {/* Total Games */}
                <div
                    className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-300 text-sm">Total Games</span>
                        <Gamepad2 className="w-5 h-5 text-purple-400"/>
                    </div>
                    <p className="text-3xl font-bold text-white">{totalGames}</p>
                </div>

                {/* Favorites */}
                <div
                    className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 border border-yellow-500/30 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-300 text-sm">Favorite Games</span>
                        <Star className="w-5 h-5 text-yellow-400 fill-yellow-400"/>
                    </div>
                    <p className="text-3xl font-bold text-white">{favoriteGames}</p>
                    <p className="text-xs text-gray-400 mt-1">
                        {totalGames > 0 ? Math.round((favoriteGames / totalGames) * 100) : 0}% of library
                    </p>
                </div>

                {/* Games Completed - Placeholder */}
                <div
                    className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-300 text-sm">Games Completed</span>
                        <Target className="w-5 h-5 text-green-400"/>
                    </div>
                    <p className="text-3xl font-bold text-white">-</p>
                    <p className="text-xs text-gray-400 mt-1">Coming soon</p>
                </div>

                {/* Hours Played - Placeholder */}
                <div
                    className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-300 text-sm">Hours Played</span>
                        <TrendingUp className="w-5 h-5 text-blue-400"/>
                    </div>
                    <p className="text-3xl font-bold text-white">-</p>
                    <p className="text-xs text-gray-400 mt-1">Coming soon</p>
                </div>

                {/* Recent Activity */}
                {recentGames.length > 0 && (
                    <div className="border-t border-white/10 pt-4">
                        <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">Recently Added</h3>
                        <div className="space-y-2">
                            {recentGames.map(game => (
                                <div
                                    key={game.gameId}
                                    onClick={() => onGameClick(game)}
                                    className="flex items-center gap-3 p-2 bg-white/5 rounded-lg hover:bg-white/10 cursor-pointer transition-colors"
                                >
                                    <img
                                        src={game.iconUrl || "/placeholder.svg"}
                                        alt={game.name}
                                        className="w-10 h-10 rounded object-cover"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-white font-medium truncate">{game.name}</p>
                                        <p className="text-xs text-gray-400">
                                            {new Date(game.purchasedAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}