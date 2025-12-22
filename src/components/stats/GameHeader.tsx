export default function StatsHeader() {
    return (
        <div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center pt-25">
                <span
                    className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                    Game Statistics
                </span>
            </h1>
            <p className="text-muted-foreground text-center">
                Track your progress and earn rewards
            </p>
        </div>
    )
}