import {useState} from 'react';
import {useSendFriendRequest} from "../../hooks/player/useFriends.ts";
import {Send, UserPlus} from "lucide-react";

export default function AddFriendForm() {
    const [name, setName] = useState("");
    const [discriminator, setDiscriminator] = useState("");
    const {mutate: sendRequest, isPending} = useSendFriendRequest();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !discriminator) return;
        sendRequest({name, discriminator});
        setName("");
        setDiscriminator("");
    };

    return (
        <div className="glass-effect p-6 rounded-2xl border border-primary/20">
            <div className="flex items-center gap-3 mb-4">
                <div className="bg-primary/20 p-2 rounded-lg">
                    <UserPlus className="text-primary w-6 h-6"/>
                </div>
                <h2 className="text-xl font-bold">Add Friend</h2>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 items-stretch">
                <div className="flex-1 relative">
                    <input
                        type="text"
                        placeholder="Username (e.g. PlayerOne)"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full bg-secondary/20 border border-primary/30 rounded-lg px-4 py-3 focus:outline-none focus:border-primary text-white h-full"
                        required
                    />
                </div>
                <div
                    className="flex items-center gap-2 bg-secondary/20 border border-primary/30 rounded-lg px-3 w-full sm:w-32">
                    <span className="text-muted-foreground select-none">#</span>
                    <input
                        type="text"
                        placeholder="12345"
                        value={discriminator}
                        onChange={e => setDiscriminator(e.target.value)}
                        maxLength={5}
                        className="w-full bg-transparent focus:outline-none text-white py-3"
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={isPending}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-50 whitespace-nowrap py-3"
                >
                    <Send size={18}/>
                    {isPending ? 'Sending...' : 'Send Request'}
                </button>
            </form>
        </div>
    );
}