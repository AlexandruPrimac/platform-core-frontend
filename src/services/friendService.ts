import {api} from "./api.ts";
import type {Friend, FriendRequest, SendFriendRequestDto} from "../model/friend.ts";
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

export async function getFriends(): Promise<Friend[]> {
    // FIX: Replaced <any[]> with <RawPlayerResponse[]>
    const response = await api.get<RawPlayerResponse[]>(BASE_URL);
    return response.data.map(mapPlayerResponse);
}

export async function getPendingRequests(): Promise<FriendRequest[]> {
    const response = await api.get<FriendRequest[]>(`${BASE_URL}/requests`);
    return response.data;
}

export async function getSentRequests(): Promise<FriendRequest[]> {
    const response = await api.get<FriendRequest[]>(`${BASE_URL}/sent`);
    return response.data;
}

export async function sendFriendRequest(payload: SendFriendRequestDto): Promise<void> {
    await api.post(`${BASE_URL}/request`, payload);
}

export async function acceptFriendRequest(senderId: string): Promise<void> {
    await api.post(`${BASE_URL}/accept/${senderId}`);
}

export async function declineFriendRequest(senderId: string): Promise<void> {
    await api.post(`${BASE_URL}/decline/${senderId}`);
}

export async function cancelFriendRequest(targetId: string): Promise<void> {
    await api.post(`${BASE_URL}/cancel/${targetId}`);
}

export async function removeFriend(friendId: string): Promise<void> {
    await api.delete(`${BASE_URL}/${friendId}`);
}