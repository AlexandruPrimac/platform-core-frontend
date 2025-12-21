import {useGameStats} from "../../hooks/games/useGameStats.ts";
import {useGames} from "../../hooks/games/useGames.ts";
import type {GameStats} from "../../model/games/gameStats.ts";

interface GameStatsSectionProps {
    playerId: string;
}

export default function GameStatsSection({playerId}: GameStatsSectionProps) {
    const {data: gameStats, isLoading: statsLoading, isError: statsError} = useGameStats(playerId);
    const {data: games, isLoading: gamesLoading} = useGames();

    if (statsLoading || gamesLoading) {
        return (
            <div
                className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-xl p-6 border border-purple-500/10 mb-8">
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
            <div
                className="bg-gradient-to-br from-orange-500/5 to-yellow-500/5 rounded-xl p-6 border border-orange-500/10 mb-8">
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
            <div
                className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-xl p-6 border border-purple-500/10 mb-8">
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
        <section className="space-y-8">
            {/* Game cards */}
            <div className="space-y-6">
                {gameStats.map((stat) => (
                    <GameStatCard
                        key={stat.gameId}
                        stat={stat}
                        gameName={gameNameMap.get(stat.gameId) || "Unknown Game"}
                    />
                ))}
            </div>
        </section>
    );
}

interface GameStatCardProps {
    stat: GameStats;
    gameName: string;
}

function GameStatCard({stat, gameName}: GameStatCardProps) {
    const formatPlaytime = (hours: number) =>
        hours < 1 ? `${Math.round(hours * 60)}m` : `${hours.toFixed(1)}h`;
    console.log("RAW STAT FROM API:", stat)

    const formatWinRate = (rate: number) => `${Math.round(rate * 100)}%`;

    const avgDurationSeconds =
        stat.aggregatedStats?.avgGame_duration_seconds ?? 0;

    const totalPlaytimeSeconds =
        stat.totalPlaytimeSeconds > 0
            ? stat.totalPlaytimeSeconds
            : avgDurationSeconds * stat.gamesPlayed;

    const playtimeHours = totalPlaytimeSeconds / 3600;
    const avgPlaytimeMinutes = avgDurationSeconds / 60;

    return (
        <div
            className="group liquid-glass rounded-xl p-6 transition-all hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-500/10">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-purple-300">
                    {gameName}
                </h3>
                <span className="text-xs text-muted-foreground">
                    Last played{" "}
                    {new Date(stat.lastPlayedAt).toLocaleDateString()}
                </span>
            </div>

            {/* Primary stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                <StatItem label="Games Played" value={stat.gamesPlayed.toString()} icon="🎮"/>
                <StatItem label="Playtime" value={formatPlaytime(playtimeHours)} icon="⏱️"/>
                <StatItem
                    label="Win Rate"
                    value={formatWinRate(stat.winRate)}
                    icon="🏆"
                    highlight={stat.winRate > 0.5}
                />
            </div>

            {/* W / L / D */}
            <div className="grid grid-cols-3 gap-3 mb-6">
                <MiniStat label="Wins" value={stat.wins} color="green"/>
                <MiniStat label="Losses" value={stat.losses} color="red"/>
                <MiniStat label="Draws" value={stat.draws} color="yellow"/>
            </div>

            {/* Aggregated stats */}
            {stat.aggregatedStats && Object.keys(stat.aggregatedStats).length > 0 && (
                <div className="border-t border-purple-500/10 pt-4">
                    <h4 className="text-sm font-semibold text-muted-foreground mb-3">
                        Detailed Statistics
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {Object.entries(stat.aggregatedStats).map(([key, value]) => (
                            <div
                                key={key}
                                className="bg-purple-500/5 rounded-lg p-3 border border-purple-500/10"
                            >
                                <div className="text-xs text-muted-foreground">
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

function MiniStat({
                      label,
                      value,
                      color,
                  }: {
    label: string;
    value: number;
    color: "green" | "red" | "yellow";
}) {
    const colors = {
        green: "bg-green-500/10 text-green-400 border-green-500/20",
        red: "bg-red-500/10 text-red-400 border-red-500/20",
        yellow: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    };

    return (
        <div className={`rounded-lg p-3 border text-center ${colors[color]}`}>
            <div className="text-2xl font-bold">{value}</div>
            <div className="text-xs text-muted-foreground">{label}</div>
        </div>
    );
}
