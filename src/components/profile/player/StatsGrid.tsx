import StatCard from "./StatCard";

interface StatsGridProps {
    playerId: string;
    selectedRole: string;
}

export default function StatsGrid({
                                      playerId,
                                      selectedRole,
                                  }: StatsGridProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
                title="Player ID"
                value={playerId}
                gradient="from-purple-500/5 to-blue-500/5"
                border="border-purple-500/10"
            />

            <StatCard
                title="Account Type"
                value={selectedRole}
                gradient="from-blue-500/5 to-violet-500/5"
                border="border-blue-500/10"
                capitalize
            />

            <StatCard
                title="Status"
                value="Active"
                gradient="from-violet-500/5 to-purple-500/5"
                border="border-violet-500/10"
                valueClassName="text-green-400"
            />
        </div>
    );
}
