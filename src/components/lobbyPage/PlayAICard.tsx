import {Brain, Play} from 'lucide-react';

interface Props {
    handlePlayAI: () => void;
}

export default function AIPlayCard({handlePlayAI}: Props) {
    return (
        <div
            className="text-center space-y-6 glass-effect rounded-2xl p-8 md:p-12 border border-border glow-animation flex flex-col justify-between">
            {/* Icon */}
            <div className="flex justify-center mb-8">
                <div className="relative">
                    <div className="absolute inset-0 bg-accent rounded-full blur-2xl opacity-50"></div>
                    <div className="relative bg-accent/20 p-6 rounded-full flex items-center justify-center">
                        <Brain size={48} className="text-accent"/>
                    </div>
                </div>
            </div>

            {/* Title & Description */}
            <div>
                <h2 className="text-2xl font-bold mb-2">Play vs AI</h2>
                <p className="text-foreground/60">
                    Prefer a solo match? Play against an intelligent AI opponent instantly.
                </p>
            </div>

            {/* Button */}
            <button
                onClick={handlePlayAI}
                className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold py-4 px-6 rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all hover:scale-105 flex items-center justify-center gap-2 group"
            >
                <Play size={20} className="group-hover:rotate-12 transition-transform"/>
                Play Now
            </button>
        </div>
    );
}
