import type {Player} from "./player.ts";


export interface FriendRequest {
    requesterId: string;
    sentAt: string;
}


export interface SendFriendRequestDto {
    name: string;
    discriminator?: string;
}

export type Friend = Player;