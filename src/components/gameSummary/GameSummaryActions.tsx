import {useNavigate} from "react-router-dom"
import {ArrowLeft, Home, RotateCcw} from "lucide-react"
import {useScrollAnimation} from "../../hooks/animation/useScrollAnimation.ts";

export function GameSummaryActions() {
    const {ref, isVisible} = useScrollAnimation()
    const navigate = useNavigate()

    const actions = [
        {
            label: "Play Again",
            icon: RotateCcw,
            /// place holder maybe to play again
            onClick: () => navigate("/lobbyPage"),
            primary: true,
        },
        {
            label: "Back to Library",
            icon: ArrowLeft,
            onClick: () => navigate("/library"),
            primary: false,
        },
        {
            label: "Home",
            icon: Home,
            onClick: () => navigate("/"),
            primary: false,
        },
    ]

    return (
        <div
            ref={ref}
            className={`transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
            <div className="flex flex-col sm:flex-row gap-4 justify-center pb-30">
                {actions.map((action, index) => {
                    const Icon = action.icon
                    return (
                        <button
                            key={index}
                            onClick={action.onClick}
                            className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
                                action.primary
                                    ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:shadow-lg hover:shadow-primary/50 hover:scale-105"
                                    : "glass-effect border border-primary/30 text-foreground hover:border-primary/60 hover:bg-primary/10"
                            }`}
                        >
                            <Icon className="w-4 h-4"/>
                            {action.label}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
