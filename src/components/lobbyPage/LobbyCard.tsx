import {useEffect, useState} from 'react';
import InitialSearchState from './InitialSearchState.tsx';
import SearchingState from './SearchingState.tsx';
import MatchFoundState from './MatchFoundState.tsx';
import AIPlayCard from "./PlayAICard.tsx";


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

    const handleCancel = () => {
        setIsSearching(false);
        setPlayerFound(false);
        setMatchTimer(0);
    };

    const handleStartGame = () => {
        alert('Starting game with opponent!');
    };

    const handlePlayAI = () => {
        alert('Starting game vs AI!');
        // Integrate AI game routing here
    };

    return (
        <div className="space-y-8">

            {/* Online Opponent Lobby */}
            <div className="glass-effect rounded-2xl p-8 md:p-12 border border-border glow-animation">
                {!isSearching && !playerFound && (
                    <InitialSearchState handleSearch={handleSearch}/>
                )}
                {isSearching && !playerFound && (
                    <SearchingState matchTimer={matchTimer} handleCancel={handleCancel}/>
                )}
                {playerFound && (
                    <MatchFoundState handleStartGame={handleStartGame} handleCancel={handleCancel}/>
                )}
            </div>

            {/* OR separator */}
            <div className="hidden md:flex items-center justify-center text-foreground/50 font-bold text-xl">
                OR
            </div>

            {/* AI Play Card */}
            <AIPlayCard handlePlayAI={handlePlayAI}/>


        </div>
    )
}
