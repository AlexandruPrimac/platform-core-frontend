interface Props {
    percentage: number;
}

export default function AchievementProgressBar({percentage}: Props) {
    return (
        <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
            <div
                className="h-full bg-gradient-to-r from-purple-400 to-accent transition-all duration-700"
                style={{width: `${percentage}%`}}
            />
        </div>
    );
}
