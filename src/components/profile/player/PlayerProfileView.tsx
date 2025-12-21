import type {PlayerProfile} from "../../../model/player/player";
import ProfileHeader from "./ProfileHeader";
import StatsGrid from "./StatsGrid";
import ProfileDetails from "./ProfileDetails";

interface ProfileViewProps {
    playerData: PlayerProfile;
    selectedRole: string;
    onEditClick: () => void;
}

export default function PlayerProfileView({
                                              playerData,
                                              selectedRole,
                                              onEditClick,
                                          }: ProfileViewProps) {
    return (
        <div className="max-w-4xl mx-auto">
            <ProfileHeader
                playerData={playerData}
                onEditClick={onEditClick}
            />

            <StatsGrid
                playerId={playerData.id}
                selectedRole={selectedRole}
            />

            <ProfileDetails
                playerData={playerData}
                selectedRole={selectedRole}
            />
        </div>
    );
}
