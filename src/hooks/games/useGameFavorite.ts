import {useMutation, useQueryClient} from '@tanstack/react-query'
import {toggleGameFavourite} from '../../services/game/gameService.ts'
import {toast} from 'sonner'

/**
 * Hook to manage game favourite status
 */
export function useGameFavourite(gameId: string) {
    const queryClient = useQueryClient()

    const mutation = useMutation({
        mutationFn: (isFavourite: boolean) => toggleGameFavourite(gameId, isFavourite),
        onSuccess: (_, isFavourite) => {
            // Invalidate and refetch games query
            queryClient.invalidateQueries({queryKey: ['playerGames']})

            // Show success toast
            if (isFavourite) {
                toast.success('Added to favourites')
            } else {
                toast.success('Removed from favourites')
            }
        },
        onError: (error) => {
            console.error('Failed to toggle favourite:', error)
            toast.error('Failed to update favourite')
        }
    })

    return {
        toggleFavourite: mutation.mutate,
        isLoading: mutation.isPending,
        isError: mutation.isError,
        error: mutation.error
    }
}