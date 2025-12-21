import {useState} from "react";
import {useGames} from "../hooks/games/useGames.ts";
import type {Game} from "../model/games/game.ts";

// Components
import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import LibraryHeader from "../components/library/LibraryHeader.tsx";
import LibraryContent from "../components/library/LibraryContent.tsx";
import FilterSidebar from "../components/library/FiltersSideBar.tsx";
import StatsSidebar from "../components/library/StatsSideBar.tsx";
import GameModal from "../components/library/GameModal.tsx";
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx";

// Hooks
import {useLibraryFilters} from "../hooks/library/useLibraryFilters.ts";
import {useLibraryStats} from "../hooks/library/useLibraryStats.ts";

/**
 * LibraryPage Component
 *
 * Main library page for viewing and managing user's game collection.
 *
 * Features:
 * - Grid and list view modes
 * - Search and sort functionality
 * - Favorites filtering
 * - Library statistics
 * - Game detail modal
 * - Collapsible sidebars
 */

type ViewMode = "grid" | "list";

export default function LibraryPage() {
    const {data: games = [], isLoading, error} = useGames();

    // UI state
    const [selectedGame, setSelectedGame] = useState<Game | null>(null);
    const [viewMode, setViewMode] = useState<ViewMode>("grid");
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [statsOpen, setStatsOpen] = useState(true);

    // Custom hooks for filters and stats
    const {
        searchTerm,
        setSearchTerm,
        sortBy,
        setSortBy,
        showFavoritesOnly,
        setShowFavoritesOnly,
        filteredGames,
        activeFiltersCount,
        clearFilters,
    } = useLibraryFilters(games);

    const {totalGames, favoriteGames, recentGames} = useLibraryStats(games);

    /**
     * Handle game play action
     */
    const handlePlayGame = (game: Game) => {
        console.log("Playing game:", game.name);
        setSelectedGame(null);
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            {/* Header with search and controls */}
            <LibraryHeader
                searchTerm={searchTerm}
                sortBy={sortBy}
                viewMode={viewMode}
                onSearchChange={setSearchTerm}
                onSortChange={setSortBy}
                onViewModeChange={setViewMode}
                onToggleStats={() => setStatsOpen(!statsOpen)}
            />

            <div className="max-w-[1800px] mx-auto px-6 py-6 flex gap-6">
                {/* Left Sidebar - Filters */}
                <FilterSidebar
                    isOpen={sidebarOpen}
                    showFavoritesOnly={showFavoritesOnly}
                    selectedGenres={[]}
                    selectedPlayers={[]}
                    genres={[]}
                    playerOptions={[]}
                    activeFiltersCount={activeFiltersCount}
                    onToggleFavorites={() => setShowFavoritesOnly(!showFavoritesOnly)}
                    onToggleGenre={() => {
                    }}
                    onTogglePlayers={() => {
                    }}
                    onClearFilters={clearFilters}
                />

                {/*Main Content Area */}
                <LibraryContent
                    games={filteredGames}
                    viewMode={viewMode}
                    isLoading={isLoading}
                    error={error}
                    sidebarOpen={sidebarOpen}
                    onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                    onGameClick={setSelectedGame}
                />

                {/* Right Sidebar - Library Stats */}
                <StatsSidebar
                    isOpen={statsOpen}
                    totalGames={totalGames}
                    favoriteGames={favoriteGames}
                    recentGames={recentGames}
                    onGameClick={setSelectedGame}
                />
            </div>

            {/*Game Detail Modal*/}
            {selectedGame && (
                <GameModal game={selectedGame}
                           onClose={() => setSelectedGame(null)}
                           onPlay={() => handlePlayGame(selectedGame)}
                />
            )}

            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    );
}