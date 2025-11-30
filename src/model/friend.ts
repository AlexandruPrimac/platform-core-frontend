import type {Player} from "./player.ts";

/**
 * Represents an incoming friend request
 */
export interface FriendRequest {
    requesterId: string;
    sentAt: string;
}

/**
 * Data needed to send a friend request
 */
export interface SendFriendRequestDto {
    name: string;
    discriminator?: string;
}

/**
 * Friend is just a Player object
 */
export type Friend = Player;