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
    return (
        <div>
            <h3 className="text-sm font-semibold mb-2">Invite a friend</h3>
            <p className="text-xs text-slate-300 mb-4">
                Share the invite link or code with your friend. Once they join, you can
                start the game.
            </p>

            <div className="space-y-3">
                {/* Invite link */}
                <div className="text-xs">
                    <label className="block mb-1 text-slate-300">Invite link</label>
                    <div className="flex gap-2">
                        <input
                            className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs outline-none"
                            value={inviteLink}
                            readOnly
                        />
                        <button
                            type="button"
                            className="px-3 py-2 rounded-xl border border-slate-600 text-xs font-semibold hover:bg-slate-800"
                            onClick={() => {
                                // ignore clipboard errors for now
                                navigator.clipboard.writeText(inviteLink).catch(() => undefined);
                            }}
                        >
                            Copy
                        </button>
                    </div>
                </div>

                {/* Invite code */}
                <div className="text-xs">
                    <label className="block mb-1 text-slate-300">Invite code</label>
                    <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-sm">
              {inviteCode}
            </span>
                        <span className="text-slate-400">
              Your friend can join via “Join with code”.
            </span>
                    </div>
                </div>

                {/* Waiting state */}
                <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-3 text-xs flex items-center justify-between">
                    <div>
                        {isOpponentJoined ? (
                            <>
                                <p className="font-semibold text-emerald-400">
                                    Opponent joined
                                </p>
                                <p className="text-slate-300">
                                    You can now start the match from the top-right button.
                                </p>
                            </>
                        ) : (
                            <>
                                <p className="font-semibold text-slate-100">
                                    Waiting for player…
                                </p>
                                <p className="text-slate-300">
                                    We’ll update this lobby as soon as someone joins with your
                                    link or code.
                                </p>
                            </>
                        )}
                    </div>

                    {!isOpponentJoined && (
                        <button
                            type="button"
                            className="ml-4 px-3 py-2 rounded-xl border border-slate-700 text-[10px] text-slate-300 hover:bg-slate-800"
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
