import {Sparkles} from "lucide-react";
import StoreSearchBar from "./StoreSearchBar.tsx";

/**
 * StoreHeroSection Component
 *
 * Hero section for the store page featuring:
 * - Page title and description
 * - New releases badge
 * - Search bar
 */

interface StoreHeroSectionProps {
    searchTerm: string;
    onSearchChange: (term: string) => void;
}

export default function StoreHeroSection({
                                             searchTerm,
                                             onSearchChange,
                                         }: StoreHeroSectionProps) {
    return (
        <div className="relative overflow-hidden">
            <main className="max-w-7xl mx-auto px-4 pt-32 pb-16 relative">
                {/* Header */}
                <div className="text-center mb-12">
                    {/* New Releases Badge */}
                    <div
                        className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                        <Sparkles className="w-4 h-4 text-primary animate-pulse"/>
                        <span className="text-sm font-medium text-primary">
              New releases every week
            </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-balance">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
              Discover Amazing Games
            </span>
                    </h1>

                    {/* Description */}
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Browse our collection of exciting games and find your next favorite
                    </p>
                </div>

                {/* Search Bar */}
                <StoreSearchBar
                    searchTerm={searchTerm}
                    onSearchChange={onSearchChange}
                    isVisible={true}
                />
            </main>
        </div>
    );
}