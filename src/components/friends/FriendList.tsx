import {useFriends, useRemoveFriend} from "../../hooks/useFriends.ts";
import {Gamepad2, MessageCircle, MoreVertical, Trash2, UserX} from "lucide-react";
import {useState} from "react";

export default function FriendList() {
    const {data: friends, isLoading} = useFriends();
    const {mutate: removeFriend} = useRemoveFriend();
    const [activeMenu, setActiveMenu] = useState<string | null>(null);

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
                                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0a0516]"></div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">{friend.name}</h3>
                                    <p className="text-xs text-muted-foreground truncate max-w-[150px]">{friend.bio || "Ready to play"}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    title="Invite to game"
                                    className="p-2 hover:bg-primary/20 rounded-lg text-primary transition-colors"
                                >
                                    <Gamepad2 size={18}/>
                                </button>
                                <div className="relative">
                                    <button
                                        onClick={() => setActiveMenu(activeMenu === friend.id ? null : friend.id)}
                                        className="p-2 hover:bg-white/10 rounded-lg text-muted-foreground transition-colors"
                                    >
                                        <MoreVertical size={18}/>
                                    </button>

                                    {activeMenu === friend.id && (
                                        <div className="absolute right-0 top-full mt-2 w-48 bg-[#1a0f2e] border border-white/10 rounded-xl shadow-xl overflow-hidden z-10">
                                            <button className="w-full text-left px-4 py-2 text-sm hover:bg-white/5 flex items-center gap-2">
                                                <MessageCircle size={14}/> Send Message
                                            </button>
                                            <button
                                                onClick={() => removeFriend(friend.id)}
                                                className="w-full text-left px-4 py-2 text-sm hover:bg-red-500/10 text-red-400 flex items-center gap-2"
                                            >
                                                <Trash2 size={14}/> Remove Friend
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}