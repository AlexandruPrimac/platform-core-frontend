import {Gamepad2, Home} from "lucide-react"

interface SuccessActionsProps {
    onGoToLibrary: () => void
    onGoHome: () => void
}

export default function SuccessActions({
                                           onGoToLibrary,
                                           onGoHome,
                                       }: SuccessActionsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-bottom duration-700 delay-300">
            <button
                onClick={onGoToLibrary}
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-5 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-primary/30"
            >
                <Gamepad2 className="w-6 h-6"/>
                Go to Library
            </button>

            <button
                onClick={onGoHome}
                className="flex items-center justify-center gap-3 bg-background/50 border border-border px-8 py-5 rounded-xl font-bold text-lg"
            >
                <Home className="w-6 h-6"/>
                Back to Home
            </button>
        </div>
    )
}
