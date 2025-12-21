import type {PlayerProfile} from "../../../model/player/player";

interface ProfileHeaderProps {
    playerData: PlayerProfile;
    onEditClick: () => void;
}

export default function ProfileHeader({
                                          playerData,
                                          onEditClick,
                                      }: ProfileHeaderProps) {
    return (
        <div className="relative">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center pt-25">
        <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
          My Profile Page
        </span>
            </h1>

            <div
                className="bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-violet-500/10 rounded-2xl p-8 mb-8 border border-purple-500/20">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                    {/* Avatar */}
                    <div className="relative">
                        <img
                            src={playerData.avatarUrl || "https://via.placeholder.com/150"}
                            alt={playerData.name}
                            className="w-32 h-32 rounded-full object-cover border-4 border-purple-400/50"
                        />
                    </div>

                    {/* User Info */}
                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-4xl font-bold mb-2">
              <span
                  className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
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

                {/* Bio Section */}
                {playerData.bio && (
                    <div className="mt-6 pt-6 border-t border-purple-500/20">
                        <h2 className="text-xl font-semibold mb-2 text-purple-400">
                            About Me
                        </h2>
                        <p className="text-muted-foreground leading-relaxed">
                            {playerData.bio}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
