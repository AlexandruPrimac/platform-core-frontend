import {useEffect, useState} from 'react';
import InitialSearchState from './InitialSearchState.tsx';
import SearchingState from './SearchingState.tsx';
import MatchFoundState from './MatchFoundState.tsx';
import AIPlayCard from "./PlayAICard.tsx";
import {toast} from "sonner";
import {api} from "../../services/api.ts";


interface LobbyCardProps {
    isSearching: boolean;
    setIsSearching: React.Dispatch<React.SetStateAction<boolean>>;
    playerFound: boolean;
    setPlayerFound: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function LobbyCard({isSearching, setIsSearching, playerFound, setPlayerFound}: LobbyCardProps) {
    const [matchTimer, setMatchTimer] = useState(0);

    useEffect(() => {
        if (isSearching && !playerFound) {
            const timer = setTimeout(() => {
                setPlayerFound(true);
                setMatchTimer(0);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [isSearching, playerFound, setPlayerFound]);

    useEffect(() => {
        if (isSearching && !playerFound) {
            const interval = setInterval(() => {
                setMatchTimer((prev) => prev + 1);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [isSearching, playerFound]);

    const handleSearch = () => {
        setIsSearching(true);
        setPlayerFound(false);
        setMatchTimer(0);
    };

    // NEW: Handle joining with a specific code
    const handleJoinWithCode = (code: string) => {
        if(!code) return;
        // Here you would implement the API call to join a specific lobby
        console.log("Joining lobby with code:", code);
        toast.info(`Connecting to lobby: ${code}...`);

        // Simulate connecting
        setIsSearching(true);
        setTimeout(() => {
            setPlayerFound(true);
            toast.success("Connected to friend's lobby!");
        }, 1500);
    };

    const handleCancel = () => {
        console.log("Match cancelled.");
        setIsSearching(false);
        setPlayerFound(false);
        setMatchTimer(0);
    };

    async function handleStartGame() {
        try {
            const response = await api.post("/api/game-sessions", {
                gameId: "11111111-1111-1111-1111-111111111111",
                player1Id: "eb9ba0fc-7ce8-4f8f-97d4-462b659c0d1d",
                player2Id: "11111111-1111-1111-1111-111111111111",
                mode: "MULTIPLAYER"
            });

            const data = response.data;

            console.log("Game session created:", data);

            // ⭐ Open game in a new tab
            window.open(data.launchUrl, "_blank");
        } catch (err) {
            console.error("Failed to start game:", err);
        }
    }

    const handlePlayAI = () => {
        toast.success('Starting game vs AI!');
    };

    return (
        <div className="space-y-8">

            {/* Online Opponent Lobby */}
            <div className="glass-effect rounded-2xl p-8 md:p-12 border border-border glow-animation">
                {!isSearching && !playerFound && (
                    <InitialSearchState
                        handleSearch={handleSearch}
                        handleJoinWithCode={handleJoinWithCode}
                    />
                )}
                {isSearching && !playerFound && (
                    <SearchingState matchTimer={matchTimer} handleCancel={handleCancel}/>
                )}
                {playerFound && (
                    <MatchFoundState handleStartGame={handleStartGame} handleCancel={handleCancel}/>
                )}
            </div>

            <div className="hidden md:flex items-center justify-center text-foreground/50 font-bold text-xl">
                OR
            </div>

            <AIPlayCard handlePlayAI={handlePlayAI}/>
        </div>
    )
}