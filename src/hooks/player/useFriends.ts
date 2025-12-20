import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {
    acceptFriendRequest,
    cancelFriendRequest,
    declineFriendRequest,
    getFriends,
    getPendingRequests,
    getSentRequests,
    removeFriend,
    sendFriendRequest
} from "../../services/player/friendService.ts";
import type {SendFriendRequestDto} from "../../model/player/friend.ts";
import {toast} from "sonner";

/**
 * Fetches user's friends list
 */
export function useFriends() {
    return useQuery({
        queryKey: ['friends'],
        queryFn: getFriends
    });
}

/**
 * Fetches pending friend requests (received)
 */
export function useFriendRequests() {
    return useQuery({
        queryKey: ['friendRequests'],
        queryFn: getPendingRequests,
        refetchInterval: 30000
    });
}

/**
 * Fetches sent friend requests
 */
export function useSentRequests() {
    return useQuery({
        queryKey: ['sentRequests'],
        queryFn: getSentRequests,
        refetchInterval: 30000
    });
}

/**
 * Cancels a sent friend request
 */
export function useCancelRequest() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: cancelFriendRequest,
        onSuccess: () => {
            toast.success("Request canceled");
            queryClient.invalidateQueries({queryKey: ['sentRequests']});
        },
        onError: () => toast.error("Failed to cancel request")
    });
}

/**
 * Sends a friend request to another player
 */
export function useSendFriendRequest() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: SendFriendRequestDto) => sendFriendRequest(data),
        onSuccess: () => {
            toast.success("Friend request sent!");
            queryClient.invalidateQueries({queryKey: ['sentRequests']});
        },
        onError: (err: any) => {
            toast.error(err.response?.data?.message || "Failed to send request");
        }
    });
}

/**
 * Accepts or declines friend requests
 */
export function useManageRequest() {
    const queryClient = useQueryClient();

    const accept = useMutation({
        mutationFn: acceptFriendRequest,
        onSuccess: () => {
            toast.success("Friend request accepted");
            queryClient.invalidateQueries({queryKey: ['friends']});
            queryClient.invalidateQueries({queryKey: ['friendRequests']});
        },
        onError: () => toast.error("Failed to accept request")
    });

    const decline = useMutation({
        mutationFn: declineFriendRequest,
        onSuccess: () => {
            toast.info("Friend request declined");
            queryClient.invalidateQueries({queryKey: ['friendRequests']});
        },
        onError: () => toast.error("Failed to decline request")
    });

    return {accept, decline};
}

/**
 * Removes a friend from friends list
 */
export function useRemoveFriend() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: removeFriend,
        onSuccess: () => {
            toast.success("Friend removed");
            queryClient.invalidateQueries({queryKey: ['friends']});
        },
        onError: () => toast.error("Failed to remove friend")
    });
}