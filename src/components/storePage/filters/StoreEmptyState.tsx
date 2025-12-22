import {Gamepad2} from "lucide-react";

/**
 * StoreEmptyState Component
 *
 * Empty state displayed when no games match the current filters.
 * Includes a reset filters button to help users recover.
 */

interface StoreEmptyStateProps {
    onResetFilters: () => void;
}

export default function StoreEmptyState({onResetFilters}: StoreEmptyStateProps) {
    return (
        <div className="text-center py-32">
            {/* Animated Icon */}
            <div className="mb-6 flex justify-center">
                <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"/>
                    <Gamepad2 className="w-20 h-20 text-primary/60 relative animate-bounce"/>
                </div>
            </div>

            {/* Message */}
            <h3 className="text-2xl font-bold text-foreground mb-2">
                No games found
            </h3>
            <p className="text-muted-foreground">
                Try adjusting your search or filters
            </p>

            {/* Reset Button */}
            <button
                onClick={onResetFilters}
                className="mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all"
            >
                Reset Filters
            </button>
        </div>
    );
}