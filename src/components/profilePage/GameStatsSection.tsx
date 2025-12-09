import {useGameStats} from "../../hooks/useGameStats";
import {useGames} from "../../hooks/useGames";
import type {GameStats} from "../../model/gameStats";

interface GameStatsSectionProps {
    playerId: string;
}

export default function GameStatsSection({playerId}: GameStatsSectionProps) {
    const {data: gameStats, isLoading: statsLoading, isError: statsError} = useGameStats(playerId);
    const {data: games, isLoading: gamesLoading} = useGames();

    if (statsLoading || gamesLoading) {
        return (
            <div className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-xl p-6 border border-purple-500/10 mb-8">
                <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Game Statistics
                </h2>
                <div className="flex justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400"></div>
                </div>
            </div>
        );
    }

    if (statsError) {
        return (
            <div className="bg-gradient-to-br from-orange-500/5 to-yellow-500/5 rounded-xl p-6 border border-orange-500/10 mb-8">
                <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Game Statistics
                </h2>
                <p className="text-muted-foreground text-center py-8">
                    Unable to load game statistics. The game stats feature may not be available yet.
                </p>
            </div>
        );
    }

    if (!gameStats || gameStats.length === 0) {
        return (
            <div className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-xl p-6 border border-purple-500/10 mb-8">
                <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Game Statistics
                </h2>
                <p className="text-muted-foreground text-center py-8">
                    No game statistics available yet. Start playing to see your stats!
                </p>
            </div>
        );
    }

    // Create a map of gameId to game name
    const gameNameMap = new Map(
        games?.map(game => [game.gameId, game.name]) || []
    );

    return (
        <div className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-xl p-6 border border-purple-500/10 mb-8">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Game Statistics
            </h2>

            <div className="space-y-6">
                {gameStats.map((stat) => (
                    <GameStatCard
                        key={stat.gameId}
                        stat={stat}
                        gameName={gameNameMap.get(stat.gameId) || "Unknown Game"}
                    />
                ))}
            </div>
        </div>
    );
}

interface GameStatCardProps {
    stat: GameStats;
    gameName: string;
}

function GameStatCard({stat, gameName}: GameStatCardProps) {
    const formatPlaytime = (hours: number) => {
        if (hours < 1) {
            return `${Math.round(hours * 60)}m`;
        }
        return `${hours.toFixed(1)}h`;
    };

    const formatWinRate = (rate: number) => {
        return `${Math.round(rate * 100)}%`;
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-lg p-6 border border-purple-500/10">
            {/* Game Name Header */}
            <h3 className="text-xl font-bold mb-4 text-purple-300">
                {gameName}
            </h3>

            {/* Primary Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <StatItem
                    label="Games Played"
                    value={stat.gamesPlayed.toString()}
                    icon="🎮"
                />
                <StatItem
                    label="Total Playtime"
                    value={formatPlaytime(stat.totalPlaytimeHours)}
                    icon="⏱️"
                />
                <StatItem
                    label="Win Rate"
                    value={formatWinRate(stat.winRate)}
                    icon="🏆"
                    highlight={stat.winRate > 0.5}
                />
                <StatItem
                    label="Avg. Playtime"
                    value={`${Math.round(stat.averagePlaytimeMinutes)}m`}
                    icon="📊"
                />
            </div>

            {/* Win/Loss/Draw Stats */}
            <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-green-400">{stat.wins}</div>
                    <div className="text-xs text-muted-foreground">Wins</div>
                </div>
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-red-400">{stat.losses}</div>
                    <div className="text-xs text-muted-foreground">Losses</div>
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-yellow-400">{stat.draws}</div>
                    <div className="text-xs text-muted-foreground">Draws</div>
                </div>
            </div>

            {/* Aggregated Stats */}
            {stat.aggregatedStats && Object.keys(stat.aggregatedStats).length > 0 && (
                <div className="border-t border-purple-500/10 pt-4">
                    <h4 className="text-sm font-semibold text-muted-foreground mb-3">
                        Detailed Statistics
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {Object.entries(stat.aggregatedStats).map(([key, value]) => (
                            <div
                                key={key}
                                className="bg-purple-500/5 rounded p-2 border border-purple-500/10"
                            >
                                <div className="text-sm font-medium text-purple-300">
                                    {formatStatKey(key)}
                                </div>
                                <div className="text-lg font-bold">
                                    {formatStatValue(value)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Last Played */}
            <div className="mt-4 text-sm text-muted-foreground text-right">
                Last played: {formatDate(stat.lastPlayedAt)}
            </div>
        </div>
    );
}

interface StatItemProps {
    label: string;
    value: string;
    icon: string;
    highlight?: boolean;
}

function StatItem({label, value, icon, highlight}: StatItemProps) {
    return (
        <div className="text-center">
            <div className="text-2xl mb-1">{icon}</div>
            <div className={`text-xl font-bold mb-1 ${highlight ? 'text-green-400' : ''}`}>
                {value}
            </div>
            <div className="text-xs text-muted-foreground">
                {label}
            </div>
        </div>
    );
}

function formatStatKey(key: string): string {
    // Convert camelCase or snake_case to Title Case
    return key
        .replace(/([A-Z])/g, ' $1')
        .replace(/_/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ')
        .trim();
}

function formatStatValue(value: number): string {
    // Format numbers with appropriate precision
    if (Number.isInteger(value)) {
        return value.toString();
    }
    return value.toFixed(2);
}
