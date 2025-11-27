import {SlidersHorizontal} from "lucide-react"

type SortOption = "name" | "price-low" | "price-high"

interface StoreSortDropdownProps {
    sortBy: SortOption
    onSortChange: (sort: SortOption) => void
}

export default function StoreSortDropdown({sortBy, onSortChange}: StoreSortDropdownProps) {
    return (
        <div className="relative group/sort">
            <div
                className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl blur-md opacity-0 group-hover/sort:opacity-100 transition-opacity"
            />
            <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="relative appearance-none bg-background/90 backdrop-blur-xl border-2 border-border/50 hover:border-primary/50 rounded-xl px-5 py-2.5 pr-12 text-foreground font-semibold focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer shadow-lg min-w-[200px]"
            >
                <option value="name" className="bg-background">Sort: Name (A-Z)</option>
                <option value="price-low" className="bg-background">Sort: Price (Low to High)</option>
                <option value="price-high" className="bg-background">Sort: Price (High to Low)</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-primary">
                <SlidersHorizontal className="w-5 h-5"/>
            </div>
        </div>
    )
}