interface DetailRowProps {
    label: string;
    value: string;
    capitalize?: boolean;
    isLast?: boolean;
}

export default function DetailRow({
                                      label,
                                      value,
                                      capitalize,
                                      isLast,
                                  }: DetailRowProps) {
    return (
        <div
            className={`flex justify-between items-center py-3 ${
                !isLast ? "border-b border-purple-500/10" : ""
            }`}
        >
            <span className="text-muted-foreground">{label}</span>
            <span className={`font-medium ${capitalize ? "capitalize" : ""}`}>
        {value}
      </span>
        </div>
    );
}
