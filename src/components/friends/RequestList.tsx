import {useEffect, useState} from "react";
import {useFriendRequests, useManageRequest} from "../../hooks/useFriends.ts";
import {Check, Clock, X} from "lucide-react";
import {getPlayerById} from "../../services/playerService.ts";
import type {Player} from "../../model/player.ts";

// Helper component to fetch and display requester details
function RequestItem({requesterId, sentAt}: { requesterId: string, sentAt: string }) {
    const [player, setPlayer] = useState<Player | null>(null);
    const {accept, decline} = useManageRequest();

    useEffect(() => {
        getPlayerById(requesterId).then(setPlayer).catch(console.error);
    }, [requesterId]);

    if (!player) return <div className="animate-pulse h-16 bg-white/5 rounded-xl"></div>;

    return (
        <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:border-primary/30 transition-all">
            <div className="flex items-center gap-4">
                <img src={player.avatarUrl || "/placeholder.svg"} alt={player.name}
                     className="w-10 h-10 rounded-full object-cover border border-primary/30"/>
                <div>
                    <div className="font-bold text-white flex items-center gap-1">
                        {player.name}
                        <span className="text-muted-foreground text-sm">#{player.role}</span>
                        {/* Note: Using role field as placeholder if discriminator isn't in Player model yet,
                            ensure Player model has discriminator if you want to show it properly */}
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
                >
                    <Check size={18}/>
                </button>
                <button
                    onClick={() => decline.mutate(player.id)}
                    disabled={decline.isPending}
                    className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                >
                    <X size={18}/>
                </button>
            </div>
        </div>
    );
}

export default function RequestList() {
    const {data: requests, isLoading} = useFriendRequests();

    if (isLoading) return <div className="text-center p-4">Loading requests...</div>;
    if (!requests || requests.length === 0) return null;

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-muted-foreground uppercase text-sm tracking-wider">Pending
                Requests</h3>
            <div className="space-y-2">
                {requests.map(req => (
                    <RequestItem key={req.requesterId} requesterId={req.requesterId} sentAt={req.sentAt}/>
                ))}
            </div>
        </div>
    );
}