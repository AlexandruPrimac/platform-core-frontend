import {Copy, Search, Users, ArrowRight} from 'lucide-react';
import {useState} from "react";
import {toast} from "sonner";

interface Props {
    handleSearch: () => void;
    handleJoinWithCode: (code: string) => void;
}

export default function InitialSearchState({handleSearch, handleJoinWithCode}: Props) {
    const [inviteCode, setInviteCode] = useState("");


    const myGameCode = "BANDIT-" + Math.floor(1000 + Math.random() * 9000);

    const onCopyCode = () => {
        navigator.clipboard.writeText(myGameCode);
        toast.success("Invite code copied to clipboard!");
    };

    return (
        <div className="text-center space-y-6">
            <div className="flex justify-center mb-8">
                <div className="relative">
                    <div className="absolute inset-0 bg-primary rounded-full blur-2xl opacity-50"></div>
                    <div className="relative bg-gradient-to-br from-primary to-accent p-6 rounded-full">
                        <Users size={48} className="text-primary-foreground"/>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-2">Ready to Play?</h2>
                <p className="text-foreground/60">
                    Search for a random opponent or invite a friend
                </p>
            </div>


            <button
                onClick={handleSearch}
                className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold py-4 px-6 rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all hover:scale-105 flex items-center justify-center gap-2 group"
            >
                <Search size={20} className="group-hover:rotate-12 transition-transform"/>
                Search for Random Opponent
            </button>


            <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-border"></div>
                <span className="flex-shrink-0 mx-4 text-foreground/40 text-xs uppercase tracking-wider">Or join friend</span>
                <div className="flex-grow border-t border-border"></div>
            </div>


            <div className="space-y-3">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={inviteCode}
                        onChange={(e) => setInviteCode(e.target.value)}
                        placeholder="Paste invite code here..."
                        className="flex-1 bg-secondary/20 border border-primary/20 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary/50 transition-all"
                    />
                    <button
                        onClick={() => handleJoinWithCode(inviteCode)}
                        disabled={!inviteCode}
                        className="bg-secondary/80 hover:bg-secondary text-white px-4 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                        <ArrowRight size={20} />
                    </button>
                </div>

                {/* Copy My Code Section */}
                <div className="flex items-center justify-center gap-2 text-sm text-foreground/60 bg-white/5 py-2 rounded-lg border border-white/5">
                    <span>Your Code: <span className="font-mono text-primary font-bold">{myGameCode}</span></span>
                    <button
                        onClick={onCopyCode}
                        className="p-1 hover:bg-white/10 rounded-md transition-colors text-primary"
                        title="Copy code"
                    >
                        <Copy size={14} />
                    </button>
                </div>
            </div>
        </div>
    )
}