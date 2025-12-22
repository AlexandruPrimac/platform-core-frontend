import {useFriends, useRemoveFriend} from "../../hooks/player/useFriends.ts";
import {Gamepad2, Trash2, UserX} from "lucide-react";

export default function FriendList() {
    const {data: friends, isLoading} = useFriends();
    const {mutate: removeFriend} = useRemoveFriend();

    if (isLoading) return <div className="text-center p-8 text-muted-foreground">Loading friends...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">My Friends</h2>
                <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {friends?.length || 0}
                </span>
            </div>

            {!friends || friends.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl bg-white/5">
                    <UserX className="w-12 h-12 mx-auto text-muted-foreground mb-3 opacity-50"/>
                    <p className="text-muted-foreground">No friends yet. Add someone to start playing!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {friends.map(friend => (
                        <div key={friend.id}
                             className="group glass-effect p-4 rounded-xl border border-white/5 hover:border-primary/40 transition-all flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <img
                                        src={friend.avatarUrl || "/placeholder.svg"}
                                        alt={friend.name}
                                        className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                                    />
                                    <div
                                        className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0a0516]"></div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-white flex items-center gap-1">
                                        {friend.name}
                                        <span
                                            className="text-xs text-muted-foreground font-normal">#{friend.discriminator}</span>
                                    </h3>
                                    <p className="text-xs text-muted-foreground truncate max-w-[150px]">{friend.bio || "Ready to play"}</p>
                                </div>
                            </div>

                            <div
                                className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    title="Invite to game"
                                    className="p-2 hover:bg-primary/20 rounded-lg text-primary transition-colors"
                                >
                                    <Gamepad2 size={18}/>
                                </button>

                                {/* Direct Remove Button */}
                                <button
                                    onClick={() => {
                                        if (confirm("Are you sure you want to remove this friend?")) {
                                            removeFriend(friend.id);
                                        }
                                    }}
                                    title="Remove Friend"
                                    className="p-2 hover:bg-red-500/20 rounded-lg text-red-400 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 size={18}/>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}