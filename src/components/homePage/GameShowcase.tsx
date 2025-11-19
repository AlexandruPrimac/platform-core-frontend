'use client'

import {Gamepad2, Trophy, Users, Zap} from 'lucide-react'
import {useScrollAnimation} from "../../hooks/useScrollAnimation.tsx";
import {Link} from "react-router-dom";

interface GameShowcaseProps {
    searchQuery: string
}

const games = [
    {
        id: 1,
        name: 'Chess Masters',
        description: 'Classical chess with dynamic AI difficulty',
        players: '2-4',
        ai: 'Advanced MCTS',
        difficulty: 'Variable',
        icon: Gamepad2,
        badge: 'Classic'
    },
    {
        id: 2,
        name: 'Connect Four Pro',
        description: 'Strategic board game with ML predictions',
        players: '2',
        ai: 'Neural Network',
        difficulty: 'Dynamic',
        icon: Trophy,
        badge: 'New'
    },
    {
        id: 3,
        name: 'TicTacToe Legends',
        description: 'Quick games with skill-based matchmaking',
        players: '2',
        ai: 'Heuristic',
        difficulty: 'Easy-Hard',
        icon: Users,
        badge: 'Popular'
    },
    {
        id: 4,
        name: 'Strategy Duels',
        description: 'Turn-based strategy with replay feature',
        players: '2-8',
        ai: 'Hybrid System',
        difficulty: 'Expert',
        icon: Zap,
        badge: 'Featured'
    },
]

export default function GameShowcase({searchQuery}: GameShowcaseProps) {
    const {ref, isVisible} = useScrollAnimation()

    const filteredGames = games.filter(game =>
        game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.description.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-background/50">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                    Featured Games
                </h2>
                <p className="text-foreground/60 mb-12 max-w-2xl">
                    Explore our collection of intelligent board games, each equipped with cutting-edge AI opponents and
                    advanced gameplay mechanics.
                </p>

                {filteredGames.length > 0 ? (
                    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredGames.map((game, index) => {
                            const IconComponent = game.icon
                            return (
                                <div
                                    key={game.id}
                                    className={`group glass-effect rounded-xl overflow-hidden hover:border-purple-400/80 transition-all hover:shadow-lg hover:shadow-purple-500/20 cursor-pointer hover:scale-105 transform ${
                                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                    }`}
                                    style={{
                                        transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
                                        transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
                                    }}
                                >
                                    <div
                                        className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 p-6 border-b border-border relative overflow-hidden">
                                        <div
                                            className="absolute top-2 right-2 inline-block px-3 py-1 text-xs font-semibold rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/50">
                                            {game.badge}
                                        </div>
                                        <div className="relative z-10">
                                            <div
                                                className="bg-purple-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 border border-purple-400/30">
                                                <IconComponent size={24} className="text-purple-400"/>
                                            </div>
                                            <h3 className="text-xl font-bold text-balance">{game.name}</h3>
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <p className="text-foreground/70 text-sm mb-4">{game.description}</p>

                                        <div className="space-y-3 mb-6">
                                            <div className="flex items-center gap-2 text-sm">
                                                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                                                <span
                                                    className="text-foreground/70">Players: <strong>{game.players}</strong></span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                                <span className="text-foreground/70">AI Type: <strong>{game.ai}</strong></span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <div className="w-2 h-2 bg-violet-500 rounded-full"></div>
                                                <span
                                                    className="text-foreground/70">Difficulty: <strong>{game.difficulty}</strong></span>
                                            </div>
                                        </div>

                                        <Link
                                            to="/lobbyPage"
                                            className="w-full py-2 bg-purple-500/20 border border-purple-400/50 text-purple-300 rounded-lg font-semibold hover:bg-purple-500 hover:text-white transition-all flex justify-center"
                                        >
                                            Play Now
                                        </Link>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-foreground/60 text-lg">No games found matching "{searchQuery}"</p>
                    </div>
                )}
            </div>
        </section>
    )
}
