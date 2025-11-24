import { Play, X } from "lucide-react";
import OpponentInfoCard from "./OpponentInfoCard.tsx";

interface Props {
    handleStartGame: () => void;
    handleCancel: () => void;
}

export default function MatchFoundState({ handleStartGame, handleCancel }: Props) {
    return (
        <div className="text-center space-y-6">
            <div className="flex justify-center mb-8">
                <div className="relative">
                    <div className="absolute inset-0 bg-primary rounded-full blur-2xl opacity-75"></div>
                    <div className="relative bg-gradient-to-br from-primary to-accent p-6 rounded-full glow-animation">
                        <Play size={48} className="text-primary-foreground" />
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-2">Opponent Found! 🎮</h2>
                <p className="text-foreground/60">An opponent is ready to play with you</p>
            </div>

            <OpponentInfoCard />

            <div className="flex gap-3 flex-col sm:flex-row">
                <button
                    onClick={handleStartGame}
                    className="flex-1 bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold py-4 px-6 rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all hover:scale-105 flex items-center justify-center gap-2"
                >
                    <Play size={20} />
                    Start Game
                </button>

                <button
                    onClick={handleCancel}
                    className="flex-1 bg-background/50 text-foreground font-bold py-4 px-6 rounded-xl hover:bg-background transition-all border border-border flex items-center justify-center gap-2"
                >
                    <X size={20} />
                    Decline
                </button>
            </div>
        </div>
    );
}
