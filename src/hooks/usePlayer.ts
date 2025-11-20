import {useMutation} from "@tanstack/react-query";
import {createPlayer} from "../services/playerService";
import type {CreatePlayerRequest, Player} from "../model/player";

export function useCreatePlayer() {
    return useMutation<Player, Error, CreatePlayerRequest>({
        mutationFn: (payload: CreatePlayerRequest) => createPlayer(payload),
    });
}
