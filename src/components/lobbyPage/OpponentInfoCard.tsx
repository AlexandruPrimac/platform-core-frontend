import {Users} from 'lucide-react';

export default function OpponentInfoCard() {
    return (
        <div className="bg-background/50 rounded-xl p-6 border border-border my-6 space-y-4">
            <div className="flex items-center justify-center gap-3 mb-4">
                <div
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
                    <Users size={24} className="text-primary-foreground"/>
                </div>
                <div>
                    <p className="font-semibold">Pro Player</p>
                    <p className="text-sm text-foreground/60">Rank: Gold</p>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                    <p className="text-2xl font-bold text-accent">1250</p>
                    <p className="text-xs text-foreground/60">Rating</p>
                </div>
                <div>
                    <p className="text-2xl font-bold text-primary">156</p>
                    <p className="text-xs text-foreground/60">Wins</p>
                </div>
                <div>
                    <p className="text-2xl font-bold text-secondary">48</p>
                    <p className="text-xs text-foreground/60">Losses</p>
                </div>
            </div>
        </div>
    )
}
