import type {Game} from "../../model/games/game.ts";

interface LobbyGameInfoProps {
    game: Game;
}

export function LobbyGameInfo({game}: LobbyGameInfoProps) {
    return (
        <section className="flex flex-col gap-4">
            {/* Game name */}
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                {game.name}
            </h1>

            {/* Game icon */}
            {game.iconUrl && (
                <div className="rounded-xl overflow-hidden border border-border">
                    <img
                        src={game.iconUrl}
                        alt={game.name}
                        className="w-full h-80 object-cover"
                    />
                </div>
            )}

            {/* Description */}
            {game.description && (
                <p className="text-sm text-muted-foreground leading-relaxed">
                    {game.description}
                </p>
            )}

            {/* Meta info */}
            <div className="mt-2 grid grid-cols-2 gap-3 text-xs">
                <InfoCard
                    label="Favorite"
                    value={game.favourite ? "Yes" : "No"}
                />

                <InfoCard
                    label="Purchased"
                    value={new Date(game.purchasedAt).toLocaleDateString()}
                />
            </div>
        </section>
    );
}

function InfoCard({label, value}: { label: string; value: string }) {
    return (
        <div className="glass-effect rounded-xl p-3 border border-border/50">
            <p className="font-semibold text-foreground mb-1">{label}</p>
            <p className="text-muted-foreground">{value}</p>
        </div>
    );
}
