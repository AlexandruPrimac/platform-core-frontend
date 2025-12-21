import {useEffect, useState} from "react";
import {useCancelRequest, useSentRequests} from "../../hooks/player/useFriends.ts";
import {Clock, X} from "lucide-react";
import {getPlayerById} from "../../services/player/playerService.ts";
import type {PlayerProfile} from "../../model/player/player.ts";


function SentRequestItem({targetId, sentAt}: { targetId: string, sentAt: string }) {
    const [player, setPlayer] = useState<PlayerProfile | null>(null);
    const {mutate: cancel, isPending} = useCancelRequest();

    useEffect(() => {
        getPlayerById(targetId).then(setPlayer).catch(console.error);
    }, [targetId]);

    if (!player) return <div className="animate-pulse h-12 bg-white/5 rounded-lg mb-2"></div>;

    return (
        <div className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-lg">
            <div className="flex items-center gap-3">
                <img src={player.avatarUrl || "/placeholder.svg"} alt={player.name}
                     className="w-8 h-8 rounded-full object-cover opacity-70"/>
                <div>
                    <div className="text-sm font-medium text-white flex items-center gap-1">
                        {player.name} <span className="text-xs text-muted-foreground">#{player.discriminator}</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Clock size={10}/>
                        {new Date(sentAt).toLocaleDateString()}
                    </div>
                </div>
            </div>
            <button
                onClick={() => cancel(player.id)}
                disabled={isPending}
                className="text-xs bg-white/5 hover:bg-red-500/10 text-muted-foreground hover:text-red-400 px-3 py-1 rounded border border-white/5 transition-colors flex items-center gap-1"
            >
                <X size={12}/> Cancel
            </button>
        </div>
    );
}

export default function SentRequestList() {
    const {data: requests} = useSentRequests();

    if (!requests || requests.length === 0) return null;

    return (
        <div className="space-y-3 mt-6">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                Sent Requests ({requests.length})
            </h3>
            <div className="space-y-2">
                {requests.map(req => (
                    <SentRequestItem key={req.requesterId} targetId={req.requesterId} sentAt={req.sentAt}/>
                ))}
            </div>
        </div>
    );
}