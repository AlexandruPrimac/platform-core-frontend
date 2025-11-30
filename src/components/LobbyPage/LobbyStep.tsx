interface LobbyStepProps {
    stepNumber: number
    label: string
    active: boolean
    completed: boolean
}

export function LobbyStep({stepNumber, label, active, completed}: LobbyStepProps) {
    return (
        <div className="flex items-center gap-2">
            <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-all ${
                    completed
                        ? "bg-primary text-primary-foreground border-primary"
                        : active
                            ? "bg-foreground text-background border-foreground"
                            : "glass-effect text-muted-foreground border-border"
                }`}
            >
                {stepNumber}
            </div>
            <span
                className={`uppercase tracking-wide text-xs ${
                    active || completed ? "text-foreground" : "text-muted-foreground"
                }`}
            >
        {label}
      </span>
        </div>
    )
}
