import {useEffect, useState} from "react"
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query"
import {addItemToBasket, clearBasket, createBasket, getBasket, removeItemFromBasket} from "../services/basketService"

export function useBasket() {
    const [basketId, setBasketId] = useState<string | null>(null)
    const queryClient = useQueryClient()

    // Initialize basket on mount
    useEffect(() => {
        const initializeBasket = async () => {
            try {
                const storedBasketId = localStorage.getItem("basketId")

                if (storedBasketId) {
                    setBasketId(storedBasketId)
                } else {
                    const newBasket = await createBasket()
                    setBasketId(newBasket.basketId)
                    localStorage.setItem("basketId", newBasket.basketId)
                }
            } catch (error) {
                console.error("Failed to initialize basket:", error)
            }
        }

        initializeBasket()
    }, [])

    const basketQuery = useQuery({
        queryKey: ["basket", basketId],
        queryFn: () => (basketId ? getBasket(basketId) : null),
        enabled: !!basketId,
    })

    const addItemMutation = useMutation({
        mutationFn: (gameId: string) => {
            if (!basketId) throw new Error("No basket ID")
            return addItemToBasket(basketId, gameId)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["basket", basketId]})
        },
    })

    const removeItemMutation = useMutation({
        mutationFn: (gameId: string) => {
            if (!basketId) throw new Error("No basket ID")
            return removeItemFromBasket(basketId, gameId)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["basket", basketId]})
        },
    })

    const clearBasketMutation = useMutation({
        mutationFn: () => {
            if (!basketId) throw new Error("No basket ID")
            return clearBasket(basketId)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["basket", basketId]})
        },
    })

    return {
        basket: basketQuery.data || null,
        isLoading: basketQuery.isLoading,
        error: basketQuery.error,
        addItem: addItemMutation.mutate,
        removeItem: removeItemMutation.mutate,
        clearBasket: clearBasketMutation.mutate,
        itemCount: basketQuery.data?.items.length || 0,
        totalPrice: basketQuery.data?.totalPrice || 0,
    }
}
