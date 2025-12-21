import {Filter} from "lucide-react";
import type {Game} from "../../model/games/game.ts";
import GamesGridView from "./GameGridView.tsx";
import GamesListView from "./GamesListView.tsx";
import LibraryLoadingState from "./state/LibraryLoadingState.tsx";
import LibraryEmptyState from "./state/LibraryEmptyState.tsx";
import LibraryErrorState from "./state/LibraryErrorState.tsx";

/**
 * LibraryContent Component
 *
 * Main content area for the library page.
 * Handles rendering of games in grid or list view,
 * along with loading, error, and empty states.
 */

type ViewMode = "grid" | "list";

interface LibraryContentProps {
    games: Game[];
    viewMode: ViewMode;
    isLoading: boolean;
    error: any;
    sidebarOpen: boolean;
    onToggleSidebar: () => void;
    onGameClick: (game: Game) => void;
}

export default function LibraryContent({
                                           games,
                                           viewMode,
                                           isLoading,
                                           error,
                                           sidebarOpen,
                                           onToggleSidebar,
                                           onGameClick,
                                       }: LibraryContentProps) {

    return (
        <div className="flex-1 min-w-0">
            {/* Stats Bar */}
            <div className="flex items-center gap-6 mb-6">
                <button
                    onClick={onToggleSidebar}
                    className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-2 transition-all"
                    aria-label={sidebarOpen ? "Close filters" : "Open filters"}
                >
                    <Filter className="w-5 h-5 text-gray-300"/>
                </button>
                <p className="text-gray-300">
                    <span className="text-2xl font-bold text-white">{games.length}</span>
                    <span className="ml-2">game{games.length !== 1 ? "s" : ""}</span>
                </p>
            </div>

            {/* Content States */}
            {isLoading ? (
                <LibraryLoadingState/>
            ) : error ? (
                <LibraryErrorState/>
            ) : games.length === 0 ? (
                <LibraryEmptyState/>
            ) : viewMode === "grid" ? (
                <GamesGridView games={games} onGameClick={onGameClick}/>
            ) : (
                <GamesListView games={games} onGameClick={onGameClick}/>
            )}
        </div>
    );
}