import {CheckCircle} from "lucide-react"

export default function SuccessHero() {
    return (
        <div className="text-center animate-in fade-in zoom-in duration-500">
            <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full animate-pulse"/>
                <CheckCircle
                    className="w-24 h-24 text-green-500 relative animate-bounce"
                    strokeWidth={2}
                />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-balance">
                <span
                    className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                    Payment Successful!
                </span>
            </h1>

            <p className="text-xl text-muted-foreground">
                Thank you for your purchase. Your games are ready to play!
            </p>
        </div>
    )
}
