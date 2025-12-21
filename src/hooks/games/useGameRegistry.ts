import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getAllGames, getMyGames, registerGame, updateGameStatus} from "../../services/game/gameRegistryService.ts";
import type {GameStatus, RegisterGameRequest} from "../../model/games/gameRegistry.ts";
import {toast} from "sonner";

/**
 * Fetch games registered by the current developer
 */
export function useMyGames() {
    return useQuery({
        queryKey: ['myGames'],
        queryFn: getMyGames
    });
}

/**
 * Fetch all registered games (admin access)
 */
export function useAllGames() {
    return useQuery({
        queryKey: ['allGames'],
        queryFn: getAllGames
    });
}

/**
 * Register a new game in the game registry
 */
export function useRegisterGame() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: RegisterGameRequest) => registerGame(data),
        onSuccess: () => {
            toast.success("Game registered successfully!");
            queryClient.invalidateQueries({queryKey: ['myGames']});
            queryClient.invalidateQueries({queryKey: ['allGames']});
        },
        onError: (err: any) => {
            toast.error(err.response?.data?.message || "Failed to register game");
        }
    });
}

/**
 * Update the status of a registered game (approve / disable)
 */
export function useUpdateGameStatus() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({id, status}: { id: string, status: GameStatus }) => updateGameStatus(id, status),
        onSuccess: (_, variables) => {
            toast.success(`Game status updated to ${variables.status}`);
            queryClient.invalidateQueries({queryKey: ['allGames']});
            queryClient.invalidateQueries({queryKey: ['activeGames']}); // Refresh store too
        },
        onError: () => {
            toast.error("Failed to update game status");
        }
    });
}