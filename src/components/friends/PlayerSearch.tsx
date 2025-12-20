import {useEffect, useState} from "react";
import {Loader2, Search, UserPlus} from "lucide-react";
import {searchPlayers} from "../../services/player/playerService.ts";
import {useSendFriendRequest} from "../../hooks/player/useFriends.ts";
import type {PlayerProfile} from "../../model/player/player.ts";
import {useDebounce} from "../../hooks/store/useDebounce.ts";

export default function PlayerSearch() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<PlayerProfile[]>([]);
    const [isSearching, setIsSearching] = useState(false);


    const debouncedQuery = useDebounce(query, 300);

    const {mutate: sendRequest, isPending} = useSendFriendRequest();


    useEffect(() => {
        if (debouncedQuery.length >= 2) {
            setIsSearching(true);
            searchPlayers(debouncedQuery)
                .then((players) => setResults(players))
                .catch((err) => console.error("Search failed", err))
                .finally(() => setIsSearching(false));
        } else {

            setResults([]);
            setIsSearching(false);
        }
    }, [debouncedQuery]);

    return (
        <div className="glass-effect p-6 rounded-2xl border border-primary/20">
            <div className="flex items-center gap-3 mb-4">
                <div className="bg-accent/20 p-2 rounded-lg">
                    <Search className="text-accent w-6 h-6"/>
                </div>
                <h2 className="text-xl font-bold">Find Players</h2>
            </div>


            <div className="relative mb-6">
                <input
                    type="text"
                    placeholder="Type at least 2 letters..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full bg-secondary/20 border border-primary/30 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-accent transition-all"
                />
                <Search className="absolute left-3 top-2.5 text-muted-foreground w-4 h-4"/>

                {/* Spinner inside the input bar */}
                {isSearching && (
                    <div className="absolute right-3 top-2.5">
                        <Loader2 className="w-4 h-4 text-accent animate-spin"/>
                    </div>
                )}
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                {results.map(player => (
                    <div key={player.id}
                         className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                        <div className="flex items-center gap-3">
                            <img
                                src={player.avatarUrl || "/placeholder.svg"}
                                alt={player.name}
                                className="w-8 h-8 rounded-full bg-primary/20 object-cover"
                            />
                            <div>
                                <p className="font-bold text-sm text-white">{player.name}</p>
                                <p className="text-xs text-muted-foreground">#{player.discriminator}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => sendRequest({
                                name: player.name,
                                discriminator: player.discriminator
                            })}
                            disabled={isPending}
                            className="p-2 text-primary hover:bg-primary/20 rounded-md transition-colors"
                            title="Add Friend"
                        >
                            <UserPlus size={18}/>
                        </button>
                    </div>
                ))}


                {results.length === 0 && debouncedQuery.length >= 2 && !isSearching && (
                    <p className="text-center text-sm text-muted-foreground py-2">No players found.</p>
                )}
                {query.length > 0 && query.length < 2 && (
                    <p className="text-center text-xs text-muted-foreground py-2">Type more to search...</p>
                )}
            </div>
        </div>
    );
}