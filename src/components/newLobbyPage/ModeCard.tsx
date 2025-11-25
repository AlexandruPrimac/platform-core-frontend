interface ModeCardProps {
    title: string;
    description: string;
    selected: boolean;
    onClick: () => void;
}

export function ModeCard({ title, description, selected, onClick }: ModeCardProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={[
                "text-left rounded-xl border p-4 transition w-full h-full",
                selected
                    ? "border-emerald-500 bg-emerald-500/10 shadow-lg"
                    : "border-slate-700 bg-slate-900/50 hover:border-slate-500",
            ].join(" ")}
        >
            <h3 className="font-semibold mb-1">{title}</h3>
            <p className="text-xs text-slate-300">{description}</p>
        </button>
    );
}
