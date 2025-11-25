import type {Difficulty} from "../../model/lobby.ts";

// ============= AiDifficultySection =============
interface AiDifficultySectionProps {
    difficulty: Difficulty | null
    onChangeDifficulty: (value: Difficulty) => void
}

export function AiDifficultySection({
                                        difficulty,
                                        onChangeDifficulty,
                                    }: AiDifficultySectionProps) {
    const difficulties: {
        label: string
        value: Difficulty
        description: string
    }[] = [
        {
            label: "Easy",
            value: "EASY",
            description: "Good for learning the rules.",
        },
        {
            label: "Normal",
            value: "NORMAL",
            description: "Balanced challenge for most players.",
        },
        {
            label: "Hard",
            value: "HARD",
            description: "Stronger AI, expects optimal play.",
        },
    ]

    return (
        <div>
            <h3 className="text-sm font-semibold mb-2 text-foreground">Choose difficulty</h3>
            <p className="text-xs text-muted-foreground mb-4">
                You can always come back and change this later.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {difficulties.map((item) => (
                    <button
                        key={item.value}
                        type="button"
                        onClick={() => onChangeDifficulty(item.value)}
                        className={`rounded-xl border px-3 py-3 text-left text-xs transition-all ${
                            difficulty === item.value
                                ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                                : "border-border glass-effect hover:border-primary/50"
                        }`}
                    >
                        <div className="font-semibold mb-1 text-foreground">{item.label}</div>
                        <div className="text-muted-foreground">{item.description}</div>
                    </button>
                ))}
            </div>
        </div>
    )
}
