import type {PlayerProfile} from "../../model/player";
import type {User} from "../../model/user"; // Import User type

interface ProfileViewProps {
    playerData: PlayerProfile;
    selectedRole: string;
    loggedInUser: User | undefined; // <--- Add this
    onEditClick: () => void;
}

export default function ProfileView({playerData, selectedRole, loggedInUser, onEditClick}: ProfileViewProps) {
    return (
        <div className="max-w-4xl mx-auto">
            {/* Profile Header */}
            <ProfileHeader
                playerData={playerData}
                onEditClick={onEditClick}
            />

            {/* Stats Grid */}
            <StatsGrid
                playerId={playerData.id}
                selectedRole={selectedRole}
            />

            {/* Profile Details */}
            <ProfileDetails
                playerData={playerData}
                loggedInUser={loggedInUser} // <--- Pass it down
            />
        </div>
    );
}

interface ProfileHeaderProps {
    playerData: PlayerProfile;
    onEditClick: () => void;
}

function ProfileHeader({playerData, onEditClick}: ProfileHeaderProps) {
    return (
        <div className="relative">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center pt-25">
                <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                    My Profile Page
                </span>
            </h1>
            <div className="bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-violet-500/10 rounded-2xl p-8 mb-8 border border-purple-500/20">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                    <div className="relative">
                        <img
                            src={playerData.avatarUrl || "https://via.placeholder.com/150"}
                            alt={playerData.name}
                            className="w-32 h-32 rounded-full object-cover border-4 border-purple-400/50"
                        />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-4xl font-bold mb-2">
                            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                                {playerData.name}
                            </span>
                        </h1>
                        {playerData.discriminator && (
                            <p className="text-muted-foreground text-lg mb-1">
                                #{playerData.discriminator}
                            </p>
                        )}
                        <p className="text-muted-foreground mb-4">
                            {playerData.email}
                        </p>
                        <button
                            onClick={onEditClick}
                            className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
                        >
                            Edit Profile
                        </button>
                    </div>
                </div>
                {playerData.bio && (
                    <div className="mt-6 pt-6 border-t border-purple-500/20">
                        <h2 className="text-xl font-semibold mb-2 text-purple-400">About Me</h2>
                        <p className="text-muted-foreground leading-relaxed">{playerData.bio}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

interface StatsGridProps {
    playerId: string;
    selectedRole: string;
}

function StatsGrid({playerId, selectedRole}: StatsGridProps) {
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

interface StatCardProps {
    title: string;
    value: string;
    gradient: string;
    border: string;
    capitalize?: boolean;
    valueClassName?: string;
}

function StatCard({title, value, gradient, border, capitalize, valueClassName}: StatCardProps) {
    return (
        <div className={`bg-gradient-to-br ${gradient} rounded-xl p-6 border ${border}`}>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">{title}</h3>
            <p className={`text-lg font-semibold truncate ${capitalize ? 'capitalize' : ''} ${valueClassName || ''}`}>
                {value}
            </p>
        </div>
    );
}

interface ProfileDetailsProps {
    playerData: PlayerProfile;
    loggedInUser: User | undefined; // <--- Add this
}

function ProfileDetails({playerData, loggedInUser}: ProfileDetailsProps) {
    // Calculate the display role based on Keycloak roles
    const displayRole = loggedInUser?.roles?.includes("admin") ? "Administrator" :
        loggedInUser?.roles?.includes("developer") ? "Game Developer" :
            "Player";

    return (
        <div className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-xl p-6 border border-purple-500/10">
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Profile Details
            </h2>
            <div className="space-y-4">
                <DetailRow label="Display Name" value={playerData.name}/>
                {playerData.discriminator && (
                    <DetailRow label="Discriminator" value={`#${playerData.discriminator}`}/>
                )}
                <DetailRow label="Email" value={playerData.email}/>

                <DetailRow
                    label="Role"
                    value={displayRole} // Use the calculated role
                    isLast
                />
            </div>
        </div>
    );
}

interface DetailRowProps {
    label: string;
    value: string;
    capitalize?: boolean;
    isLast?: boolean;
}

function DetailRow({label, value, capitalize, isLast}: DetailRowProps) {
    return (
        <div className={`flex justify-between items-center py-3 ${!isLast ? 'border-b border-purple-500/10' : ''}`}>
            <span className="text-muted-foreground">{label}</span>
            <span className={`font-medium ${capitalize ? 'capitalize' : ''}`}>{value}</span>
        </div>
    );
}