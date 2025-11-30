// pages/LobbyPageWrapper.tsx
import {useContext, useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import {LobbyPage} from './LobbyPage';
import {getLobbyById} from '../services/lobbyService';
import type {LobbyResponse} from '../model/lobbyResponse';
import {getCurrentPlayerId} from '../services/playerService';
import SecurityContext from '../context/SecurityContext';

// Import your GameInfo type
import type {GameInfo} from '../model/game-info';

export function LobbyPageWrapper() {
    const {lobbyId} = useParams<{ lobbyId: string }>();
    const [lobbyData, setLobbyData] = useState<LobbyResponse | null>(null);
    const [gameInfo, setGameInfo] = useState<GameInfo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const {isInitialised, isAuthenticated} = useContext(SecurityContext);
    const currentPlayerId = getCurrentPlayerId();

    // Wait for Keycloak to initialize
    if (!isInitialised) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="text-center">
                    <div
                        className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-600 border-t-slate-200 mb-4"></div>
                    <p className="text-slate-300">Initializing...</p>
                </div>
            </div>
        );
    }

    // Redirect to login if not authenticated
    if (!isAuthenticated()) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="text-center max-w-md">
                    <h1 className="text-2xl font-bold text-yellow-400 mb-4">Authentication Required</h1>
                    <p className="text-slate-300 mb-6">
                        You need to be logged in to view this lobby.
                    </p>
                    <button
                        onClick={() => window.location.href = '/login'}
                        className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg text-white transition"
                    >
                        Login
                    </button>
                </div>
            </div>
        );
    }

    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        if (!lobbyId) return;

        async function fetchLobbyData() {
            try {
                setLoading(true);
                setError(null);

                // Fetch lobby data using your existing API service
                const lobby = await getLobbyById(lobbyId!);
                setLobbyData(lobby);

                // TODO: Fetch game info using your game service
                // const game = await getGameById(lobby.gameId);
                // setGameInfo(game);

                // For now, mock game data - replace with actual API call
                setGameInfo({
                    id: lobby.gameId,
                    title: "Example Game",
                    description: "An exciting multiplayer game",
                    genre: "Strategy",
                    estimatedDuration: "15-30 min",
                    minPlayers: 2,
                    maxPlayers: 2,
                    thumbnailUrl: "https://m.media-amazon.com/images/I/81fEiLrmZ8L._AC_UF894,1000_QL80_.jpg",
                });

            } catch (err) {
                console.error('Failed to fetch lobby:', err);
                setError('Failed to load lobby. Please check the URL and try again.');
            } finally {
                setLoading(false);
            }
        }

        fetchLobbyData();
    }, [lobbyId]);

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="text-center">
                    <div
                        className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-600 border-t-slate-200 mb-4"></div>
                    <p className="text-slate-300">Loading lobby...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (error || !lobbyData || !gameInfo) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="text-center max-w-md">
                    <h1 className="text-2xl font-bold text-red-400 mb-4">Error</h1>
                    <p className="text-slate-300 mb-6">
                        {error || 'Failed to load lobby data'}
                    </p>
                    <a
                        href="/"
                        className="inline-block px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-100 transition"
                    >
                        Go Home
                    </a>
                </div>
            </div>
        );
    }

    // Determine if current user is the owner
    const isOwner = lobbyData.ownerPlayerId === currentPlayerId;

    // Generate invite link
    const inviteLink = `${window.location.origin}/lobby/${lobbyId}`;
    // @ts-ignore
    const inviteCode = lobbyData.inviteCode || lobbyId.substring(0, 6).toUpperCase();

    return (
        <LobbyPage
            game={gameInfo}
            initialInviteLink={inviteLink}
            initialInviteCode={inviteCode}
            isOwner={isOwner}
        />
    );
}