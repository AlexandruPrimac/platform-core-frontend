import {useMutation, useQuery} from "@tanstack/react-query";
import {createPlayer, playerApi} from "../services/playerService";
import type {CreatePlayerRequest, Player} from "../model/player";

export function useCreatePlayer() {
    return useMutation<Player, Error, CreatePlayerRequest>({
        mutationFn: (payload: CreatePlayerRequest) => createPlayer(payload),
    });
}

export const usePlayer = (playerId: string) =>
    useQuery<Player>({
        queryKey: ["player", playerId],
        queryFn: () => playerApi.getPlayerById(playerId),
        enabled: !!playerId,
    })
