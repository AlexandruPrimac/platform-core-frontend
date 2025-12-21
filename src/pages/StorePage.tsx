import {useState} from "react";
import {toast} from "sonner";
import {ShoppingCart} from "lucide-react";
import {useAddToBasket, useGames} from "../hooks/store/useStore.ts";
import type {StoreCatalogEntry} from "../model/store/store.ts";

// Components
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import LoadingState from "../components/common/LoadingState";
import StoreHeroSection from "../components/storePage/StoreHeroSection.tsx";
import StoreResults from "../components/storePage/StoreResults.tsx";
import StoreGameModal from "../components/storePage/StoreModal.tsx";
import StoreFilters from "../components/storePage/filters/StoreFilters.tsx";

// Hooks
import {useStoreFilters} from "../hooks/store/useStoreFilters.ts";
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx";


/**
 * StorePage Component
 *
 * Main store page for browsing and purchasing games.
 *
 * Features:
 * - Game catalog browsing
 * - Search functionality
 * - Genre filtering
 * - Price range filtering
 * - Multiple sort options
 * - Add to cart functionality
 * - Game detail modal
 */

export default function StorePage() {
    const {data: games = [], isLoading} = useGames();
    const addToBasket = useAddToBasket();

    // State management
    const [selectedGame, setSelectedGame] = useState<StoreCatalogEntry | null>(null);

    // Custom hook for filtering logic
    const {
        searchTerm,
        setSearchTerm,
        sortBy,
        setSortBy,
        selectedGenre,
        setSelectedGenre,
        priceRange,
        setPriceRange,
        availableGenres,
        maxPrice,
        filteredGames,
        resetFilters,
    } = useStoreFilters(games);

    /**
     * Handle adding game to cart with toast notification
     */
    const handleAddToCart = (gameId: string, gameName: string) => {
        addToBasket.mutate(gameId);
        toast.success(`${gameName} added to cart!`, {
            description: "Continue shopping or proceed to checkout",
            icon: <ShoppingCart className="w-4 h-4"/>,
        });
    };

    /**
     * Handle adding game from modal and closing it
     */
    const handleAddFromModal = (gameId: string, gameName: string) => {
        handleAddToCart(gameId, gameName);
        setSelectedGame(null);
    };

    // Loading state
    if (isLoading) {
        return <LoadingState message="Loading amazing games..."/>;
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            {/* Hero Section with Search and Filters */}
            <StoreHeroSection
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />

            {/* Filters Section */}
            <StoreFilters
                filterState={{
                    searchTerm,
                    sortBy,
                    selectedGenre,
                    priceRange,
                }}
                availableGenres={availableGenres}
                maxPrice={maxPrice}
                onSearchChange={setSearchTerm}
                onSortChange={setSortBy}
                onGenreChange={setSelectedGenre}
                onPriceChange={setPriceRange}
                onResetFilters={resetFilters}
            />

            {/* Results Section */}
            <StoreResults
                games={filteredGames}
                priceRange={priceRange}
                maxPrice={maxPrice}
                isAddingToCart={addToBasket.isPending}
                onPriceChange={setPriceRange}
                onResetFilters={resetFilters}
                onGameClick={setSelectedGame}
                onAddToCart={handleAddToCart}
            />

            {/* Game Detail Modal */}
            {selectedGame && (
                <StoreGameModal
                    game={selectedGame}
                    isAddingToCart={addToBasket.isPending}
                    onClose={() => setSelectedGame(null)}
                    onAddToCart={() => handleAddFromModal(selectedGame.id, selectedGame.name)}
                />
            )}

            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    );
}