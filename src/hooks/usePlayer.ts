import {useMutation, useQuery} from "@tanstack/react-query";
import {createPlayer, playerApi} from "../services/playerService";
import type {CreatePlayerRequest, Player} from "../model/player";

/**
 * Creates a new player profile
 */
export function useCreatePlayer() {
    return useMutation<Player, Error, CreatePlayerRequest>({
        mutationFn: (payload: CreatePlayerRequest) => createPlayer(payload),
    });
}

/**
 * Fetches player details by ID
 */
export const usePlayer = (playerId: string) =>
    useQuery<Player>({
        queryKey: ["player", playerId],
        queryFn: () => playerApi.getPlayerById(playerId),
        enabled: !!playerId,
    })