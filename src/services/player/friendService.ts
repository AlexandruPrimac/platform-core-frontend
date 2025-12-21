import {api} from "../api.ts";
import type {Friend, FriendRequest, SendFriendRequestDto} from "../../model/player/friend.ts";
import {mapPlayerResponse} from "./playerService.ts";

const BASE_URL = "/api/players/me/friends";

interface RawPlayerResponse {
    id: string;
    playerInfoResponse: {
        name: string;
        discriminator: string;
        email: string;
        avatarUrl: string;
        bio: string;
    }
}

/** Fetches the user's friends list */
export async function getFriends(): Promise<Friend[]> {
    const response = await api.get<RawPlayerResponse[]>(BASE_URL);
    return response.data.map(mapPlayerResponse);
}

/** Fetches pending friend requests (received) */
export async function getPendingRequests(): Promise<FriendRequest[]> {
    const response = await api.get<FriendRequest[]>(`${BASE_URL}/requests`);
    return response.data;
}

/** Fetches sent friend requests */
export async function getSentRequests(): Promise<FriendRequest[]> {
    const response = await api.get<FriendRequest[]>(`${BASE_URL}/sent`);
    return response.data;
}

/** Sends a friend request to another player */
export async function sendFriendRequest(payload: SendFriendRequestDto): Promise<void> {
    await api.post(`${BASE_URL}/request`, payload);
}

/** Accepts a friend request */
export async function acceptFriendRequest(senderId: string): Promise<void> {
    await api.post(`${BASE_URL}/accept/${senderId}`);
}

/** Declines a friend request */
export async function declineFriendRequest(senderId: string): Promise<void> {
    await api.post(`${BASE_URL}/decline/${senderId}`);
}

/** Cancels a sent friend request */
export async function cancelFriendRequest(targetId: string): Promise<void> {
    await api.post(`${BASE_URL}/cancel/${targetId}`);
}

/** Removes a friend from friends list */
export async function removeFriend(friendId: string): Promise<void> {
    await api.delete(`${BASE_URL}/${friendId}`);
}
