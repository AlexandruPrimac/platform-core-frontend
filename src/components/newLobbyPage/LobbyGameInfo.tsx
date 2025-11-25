import type {GameInfo} from "../../model/game-info.ts"

interface LobbyGameInfoProps {
    game: GameInfo
}

export function LobbyGameInfo({game}: LobbyGameInfoProps) {
    return (
        <section className="glass-effect rounded-2xl p-6 shadow-xl flex flex-col gap-4">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                {game.title}
            </h1>

            {game.thumbnailUrl && (
                <div className="rounded-xl overflow-hidden border border-border">
                    <img
                        src={game.thumbnailUrl}
                        alt={game.title}
                        className="w-full h-40 object-cover"
                    />
                </div>
            )}

            <p className="text-sm text-muted-foreground leading-relaxed">
                {game.description}
            </p>

            <div className="mt-2 grid grid-cols-2 gap-3 text-xs">
                <div className="glass-effect rounded-xl p-3 border border-border/50">
                    <p className="font-semibold text-foreground mb-1">Genre</p>
                    <p className="text-muted-foreground">{game.genre}</p>
                </div>
                <div className="glass-effect rounded-xl p-3 border border-border/50">
                    <p className="font-semibold text-foreground mb-1">Average game</p>
                    <p className="text-muted-foreground">{game.estimatedDuration}</p>
                </div>
                <div className="glass-effect rounded-xl p-3 border border-border/50">
                    <p className="font-semibold text-foreground mb-1">Players</p>
                    <p className="text-muted-foreground">
                        {game.minPlayers}–{game.maxPlayers} players
                    </p>
                </div>
                <div className="glass-effect rounded-xl p-3 border border-border/50">
                    <p className="font-semibold text-foreground mb-1">Modes</p>
                    <p className="text-muted-foreground">AI, Multiplayer</p>
                </div>
            </div>
        </section>
    )
}