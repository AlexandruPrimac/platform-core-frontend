import {useCallback, useEffect, useState} from 'react';
import type {Game} from "../../model/games/game.ts";
import chatbotService from "../../services/chatbot/chatBotService.ts";


export const useChatbotGames = () => {
    const [games, setGames] = useState<Game[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchGames = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await chatbotService.getGames();
            setGames(response.games);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to fetch games';
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchGames();
    }, [fetchGames]);

    return {
        games,
        isLoading,
        error,
        refetch: fetchGames,
    };
};