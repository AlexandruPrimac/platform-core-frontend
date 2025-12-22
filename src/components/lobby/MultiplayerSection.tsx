import {toast} from "sonner";

interface MultiplayerSectionProps {
    inviteLink: string;
    inviteCode: string;
    isOpponentJoined: boolean;
    onSimulateJoin: () => void;
}

export function MultiplayerSection({
                                       inviteLink,
                                       inviteCode,
                                       isOpponentJoined,
                                       onSimulateJoin,
                                   }: MultiplayerSectionProps) {

    const handleCopy = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            toast.success("Copied to clipboard!");
        } catch {
            toast.error("Failed to copy!");
        }
    };

    return (
        <div>
            <h3 className="text-sm font-semibold mb-2 text-foreground">Invite a friend</h3>
            <p className="text-xs text-muted-foreground mb-4">
                Share the invite link or code with your friend. Once they join, you can
                start the game.
            </p>

            <div className="space-y-3">
                {/* Invite link */}
                <div className="text-xs">
                    <label className="block mb-1 text-muted-foreground">Invite link</label>
                    <div className="flex gap-2">
                        <input
                            className="flex-1 rounded-xl border border-border glass-effect px-3 py-2 text-xs outline-none text-foreground focus:border-primary/50 transition-colors"
                            value={inviteLink}
                            readOnly
                        />
                        <button
                            type="button"
                            className="px-3 py-2 rounded-xl border border-border glass-effect text-xs font-semibold hover:border-primary/50 hover:bg-primary/10 text-foreground transition-all"
                            onClick={() => handleCopy(inviteLink)}
                        >
                            Copy
                        </button>
                    </div>
                </div>

                {/* Invite code */}
                <div className="text-xs">
                    <label className="block mb-1 text-muted-foreground">Invite code</label>
                    <div className="flex items-center gap-2">
                        <span
                            className="inline-flex items-center justify-center rounded-xl border border-border glass-effect px-3 py-2 font-mono text-sm text-foreground"
                        >
                            {inviteCode}
                        </span>
                        <span className="text-muted-foreground">
                            Your friend can join via "Join with code".
                        </span>
                    </div>
                </div>

                {/* Waiting state */}
                <div
                    className="mt-4 rounded-xl border border-border glass-effect px-3 py-3 text-xs flex items-center justify-between"
                >
                    <div>
                        {isOpponentJoined ? (
                            <>
                                <p className="font-semibold text-primary">Opponent joined</p>
                                <p className="text-muted-foreground">
                                    You can now start the match from the top-right button.
                                </p>
                            </>
                        ) : (
                            <>
                                <p className="font-semibold text-foreground">Waiting for player…</p>
                                <p className="text-muted-foreground">
                                    We'll update this lobby as soon as someone joins with your link
                                    or code.
                                </p>
                            </>
                        )}
                    </div>

                    {!isOpponentJoined && (
                        <button
                            type="button"
                            className="ml-4 px-3 py-2 rounded-xl border border-border glass-effect text-[10px] text-muted-foreground hover:border-primary/50 hover:text-foreground transition-all"
                            onClick={onSimulateJoin}
                        >
                            Simulate join
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
