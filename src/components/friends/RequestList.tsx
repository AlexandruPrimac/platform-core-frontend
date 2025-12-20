import {useEffect, useState} from "react";
import {useFriendRequests, useManageRequest} from "../../hooks/player/useFriends.ts";
import {Check, Clock, X} from "lucide-react";
import {getPlayerById} from "../../services/player/playerService.ts";
import type {PlayerProfile} from "../../model/player/player.ts";

function RequestItem({requesterId, sentAt}: { requesterId: string, sentAt: string }) {
    const [player, setPlayer] = useState<PlayerProfile | null>(null);
    const {accept, decline} = useManageRequest();

    useEffect(() => {
        getPlayerById(requesterId).then(setPlayer).catch(console.error);
    }, [requesterId]);

    if (!player) return <div className="animate-pulse h-20 bg-white/5 rounded-xl mb-2"></div>;

    return (
        <div
            className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:border-primary/30 transition-all">
            <div className="flex items-center gap-4">
                <img src={player.avatarUrl || "/placeholder.svg"} alt={player.name}
                     className="w-10 h-10 rounded-full object-cover border border-primary/30"/>
                <div>
                    <div className="font-bold text-white flex items-center gap-1">
                        {player.name}
                        <span className="text-muted-foreground text-sm font-normal">#{player.discriminator}</span>
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock size={12}/>
                        {new Date(sentAt).toLocaleDateString()}
                    </div>
                </div>
            </div>
            <div className="flex gap-2">
                <button
                    onClick={() => accept.mutate(player.id)}
                    disabled={accept.isPending}
                    className="p-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500 hover:text-white transition-colors"
                    title="Accept"
                >
                    <Check size={18}/>
                </button>
                <button
                    onClick={() => decline.mutate(player.id)}
                    disabled={decline.isPending}
                    className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                    title="Decline"
                >
                    <X size={18}/>
                </button>
            </div>
        </div>
    );
}

export default function RequestList() {
    const {data: requests, isLoading} = useFriendRequests();

    if (isLoading) return <div className="text-center p-4 text-muted-foreground">Loading requests...</div>;
    if (!requests || requests.length === 0) return null;

    return (
        <div className="space-y-4 mt-8">
            <h3 className="text-lg font-semibold text-primary uppercase text-sm tracking-wider">
                Pending Requests ({requests.length})
            </h3>
            <div className="space-y-2">
                {requests.map(req => (
                    <RequestItem key={req.requesterId} requesterId={req.requesterId} sentAt={req.sentAt}/>
                ))}
            </div>
        </div>
    );
}