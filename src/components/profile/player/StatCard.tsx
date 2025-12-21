interface StatCardProps {
    title: string;
    value: string;
    gradient: string;
    border: string;
    capitalize?: boolean;
    valueClassName?: string;
}

export default function StatCard({
                                     title,
                                     value,
                                     gradient,
                                     border,
                                     capitalize,
                                     valueClassName,
                                 }: StatCardProps) {
    return (
        <div className={`bg-gradient-to-br ${gradient} rounded-xl p-6 border ${border}`}>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
                {title}
            </h3>
            <p
                className={`text-lg font-semibold truncate ${
                    capitalize ? "capitalize" : ""
                } ${valueClassName || ""}`}
            >
                {value}
            </p>
        </div>
    );
}
