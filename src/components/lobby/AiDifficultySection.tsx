import type {Difficulty} from "../../model/lobby/lobby.ts";

interface AiDifficultySectionProps {
    difficulty: Difficulty | null;
    onChangeDifficulty: (value: Difficulty) => void;
}

export function AiDifficultySection({
                                        difficulty,
                                        onChangeDifficulty,
                                    }: AiDifficultySectionProps) {

    const difficulties: {
        label: string;
        value: Difficulty;
        description: string;
        image: string;
    }[] = [
        {
            label: "Easy",
            value: "EASY",
            description: "Good for learning the rules.",
            image: "/images/ai/easy.png",
        },
        {
            label: "Medium",
            value: "MEDIUM",
            description: "Balanced for most players.",
            image: "/images/ai/medium.png",
        },
        {
            label: "Hard",
            value: "HARD",
            description: "Strong AI, expects optimal play.",
            image: "/images/ai/hard.png",
        },
        {
            label: "Very Hard",
            value: "VERY_HARD",
            description: "Top-tier AI. Extremely punishing.",
            image: "/images/ai/veryhard.png",
        },
    ];

    return (
        <div>
            <h3 className="text-sm font-semibold mb-3 text-foreground">
                Select AI Difficulty
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {difficulties.map((item) => (
                    <button
                        key={item.value}
                        type="button"
                        onClick={() => onChangeDifficulty(item.value)}
                        className={`rounded-xl border px-2 py-2 text-left text-xs transition-all flex gap-2 items-center ${
                            difficulty === item.value
                                ? "border-primary bg-primary/10 shadow-md shadow-primary/20"
                                : "border-border glass-effect hover:border-primary/50"
                        }`}
                    >
                        {/* AI Image */}
                        <img
                            src={item.image}
                            alt={item.label}
                            className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                        />

                        {/* Text */}
                        <div className="flex flex-col">
                            <div className="font-semibold text-foreground">{item.label}</div>
                            <div className="text-muted-foreground text-[10px] leading-tight">
                                {item.description}
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
