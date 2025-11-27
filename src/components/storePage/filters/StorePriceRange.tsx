interface StorePriceRangeProps {
    priceRange: [number, number]
    maxPrice: number
    onPriceChange: (range: [number, number]) => void
}

export default function StorePriceRange({priceRange, maxPrice, onPriceChange}: StorePriceRangeProps) {
    return (
        <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-foreground">Price Range:</span>
            <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-primary">€{priceRange[0].toFixed(2)}</span>
                <input
                    type="range"
                    min="0"
                    max={maxPrice}
                    value={priceRange[0]}
                    onChange={(e) => {
                        const newMin = Math.min(Number(e.target.value), priceRange[1])
                        onPriceChange([newMin, priceRange[1]])
                    }}
                    className="w-32 accent-primary h-2 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm font-bold text-accent">€{priceRange[1].toFixed(2)}</span>
                <input
                    type="range"
                    min="0"
                    max={maxPrice}
                    value={priceRange[1]}
                    onChange={(e) => {
                        const newMax = Math.max(Number(e.target.value), priceRange[0])
                        onPriceChange([priceRange[0], newMax])
                    }}
                    className="w-32 accent-accent h-2 rounded-lg appearance-none cursor-pointer"
                />
            </div>
        </div>
    )
}