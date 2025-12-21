import {Gamepad2} from "lucide-react";

/**
 * LibraryEmptyState Component
 *
 * Empty state displayed when no games match current filters.
 */

export default function LibraryEmptyState() {
    return (
        <div className="text-center py-24 bg-white/5 rounded-2xl border border-white/10">
            <Gamepad2 className="w-16 h-16 text-gray-600 mx-auto mb-4"/>
            <p className="text-xl text-gray-300 mb-2">No games found</p>
            <p className="text-sm text-gray-500">Try adjusting your filters</p>
        </div>
    );
}