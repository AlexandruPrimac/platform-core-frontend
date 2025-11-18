import {Search, X} from 'lucide-react';

interface Props {
    matchTimer: number;
    handleCancel: () => void;
}

export default function SearchingState({matchTimer, handleCancel}: Props) {
    return (
        <div className="text-center space-y-6">
            <div className="flex justify-center mb-8">
                <div className="relative">
                    <div className="absolute inset-0 bg-accent rounded-full blur-2xl opacity-50 animate-pulse"></div>
                    <div
                        className="relative bg-gradient-to-br from-accent to-primary p-6 rounded-full animate-spin"
                        style={{animationDuration: '3s'}}>
                        <Search size={48} className="text-primary-foreground"/>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-2">Searching for Opponent</h2>
                <p className="text-foreground/60">Searching across the platform...</p>
            </div>

            <div className="text-4xl font-bold text-accent">{matchTimer}s</div>

            <button
                onClick={handleCancel}
                className="w-full bg-destructive/20 text-destructive font-bold py-4 px-6 rounded-xl hover:bg-destructive/30 transition-all border border-destructive/50 flex items-center justify-center gap-2"
            >
                <X size={20}/>
                Cancel Search
            </button>
        </div>
    )
}
