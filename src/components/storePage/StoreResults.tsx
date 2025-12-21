import type {StoreCatalogEntry} from "../../model/store/store.ts";
import StorePriceRange from "./filters/StorePriceRange.tsx";
import StoreGameCard from "./StoreGameCard.tsx";
import StoreEmptyState from "./filters/StoreEmptyState.tsx";

/**
 * StoreResults Component
 *
 * Displays the game catalog results with:
 * - Results count
 * - Price range filter
 * - Game cards grid
 * - Empty state when no results
 */

interface StoreResultsProps {
    games: StoreCatalogEntry[];
    priceRange: [number, number];
    maxPrice: number;
    isAddingToCart: boolean;
    onPriceChange: (range: [number, number]) => void;
    onResetFilters: () => void;
    onGameClick: (game: StoreCatalogEntry) => void;
    onAddToCart: (gameId: string, gameName: string) => void;
}

export default function StoreResults({
                                         games,
                                         priceRange,
                                         maxPrice,
                                         isAddingToCart,
                                         onPriceChange,
                                         onResetFilters,
                                         onGameClick,
                                         onAddToCart,
                                     }: StoreResultsProps) {
    return (
        <main className="max-w-7xl mx-auto px-4 py-12">
            {/* Results Header */}
            <div className="mb-8 flex items-center justify-between">
                <p className="text-muted-foreground font-medium flex items-center gap-2">
          <span className="text-2xl font-bold text-foreground">
            {games.length}
          </span>
                    <span>game{games.length !== 1 ? "s" : ""} found</span>
                </p>

                <StorePriceRange
                    priceRange={priceRange}
                    maxPrice={maxPrice}
                    onPriceChange={onPriceChange}
                />
            </div>

            {/* Games Grid or Empty State */}
            {games.length === 0 ? (
                <StoreEmptyState onResetFilters={onResetFilters}/>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {games.map((game, index) => (
                        <StoreGameCard
                            key={game.id}
                            game={game}
                            index={index}
                            isVisible={true}
                            isAddingToCart={isAddingToCart}
                            onCardClick={() => onGameClick(game)}
                            onAddToCart={(e: { stopPropagation: () => void }) => {
                                e.stopPropagation();
                                onAddToCart(game.id, game.name);
                            }}
                        />
                    ))}
                </div>
            )}
        </main>
    );
}