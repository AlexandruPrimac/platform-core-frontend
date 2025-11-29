interface ModeCardProps {
    title: string
    description: string
    selected: boolean
    onClick: () => void
}

export function ModeCard({title, description, selected, onClick}: ModeCardProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`text-left rounded-xl border p-4 transition-all w-full h-full relative overflow-hidden group ${
                selected
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                    : "border-border glass-effect hover:border-primary/50"
            }`}
        >
            {/* Glow effect on hover */}
            {!selected && (
                <div
                    className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity"/>
            )}

            <div className="relative">
                <h3 className="font-semibold mb-1 text-foreground">{title}</h3>
                <p className="text-xs text-muted-foreground">{description}</p>
            </div>
        </button>
    )
}