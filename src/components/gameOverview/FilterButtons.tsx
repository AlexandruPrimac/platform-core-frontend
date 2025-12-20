type FilterType = "all" | "unlocked" | "locked" | "in-progress"

interface FilterButtonsProps {
    filter: FilterType
    onFilterChange: (filter: FilterType) => void
}

const filters: FilterType[] = ["all", "unlocked", "locked", "in-progress"]

const filterLabels: Record<FilterType, string> = {
    "all": "All",
    "unlocked": "Unlocked",
    "locked": "Locked",
    "in-progress": "In Progress"
}

export default function FilterButtons({filter, onFilterChange}: FilterButtonsProps) {
    return (
        <div className="flex flex-wrap gap-3 mb-8">
            {filters.map((f) => (
                <button
                    key={f}
                    onClick={() => onFilterChange(f)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        filter === f
                            ? "bg-primary text-primary-foreground"
                            : "glass-effect border border-border text-foreground hover:border-primary"
                    }`}
                >
                    {filterLabels[f]}
                </button>
            ))}
        </div>
    )
}