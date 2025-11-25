interface LobbyStepProps {
    stepNumber: number;
    label: string;
    active: boolean;
    completed: boolean;
}

export function LobbyStep({ stepNumber, label, active, completed }: LobbyStepProps) {
    return (
        <div className="flex items-center gap-2">
            <div
                className={[
                    "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border",
                    completed
                        ? "bg-emerald-500 text-slate-950 border-emerald-400"
                        : active
                            ? "bg-slate-100 text-slate-900 border-slate-100"
                            : "bg-slate-900 text-slate-400 border-slate-700",
                ].join(" ")}
            >
                {stepNumber}
            </div>
            <span
                className={[
                    "uppercase tracking-wide",
                    active || completed ? "text-slate-100" : "text-slate-500",
                ].join(" ")}
            >
        {label}
      </span>
        </div>
    );
}
