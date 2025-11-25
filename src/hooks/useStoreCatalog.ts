import {useQuery} from "@tanstack/react-query"
import {fetchCatalogGames, type StoreGame} from "../services/storeService"

export function useStoreCatalog() {
    return useQuery<StoreGame[], Error>({
        queryKey: ["storeCatalog"],
        queryFn: fetchCatalogGames,
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}
