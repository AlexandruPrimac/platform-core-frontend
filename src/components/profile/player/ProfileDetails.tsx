import type {PlayerProfile} from "../../../model/player/player";
import DetailRow from "./DetailRow";

interface ProfileDetailsProps {
    playerData: PlayerProfile;
    selectedRole: string;
}

export default function ProfileDetails({
                                           playerData,
                                           selectedRole,
                                       }: ProfileDetailsProps) {
    return (
        <div className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-xl p-6 border border-purple-500/10">
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Profile Details
            </h2>

            <div className="space-y-4">
                <DetailRow label="Display Name" value={playerData.name}/>

                {playerData.discriminator && (
                    <DetailRow
                        label="Discriminator"
                        value={`#${playerData.discriminator}`}
                    />
                )}

                <DetailRow label="Email" value={playerData.email}/>

                <DetailRow
                    label="Role"
                    value={playerData.role || selectedRole}
                    capitalize
                    isLast
                />
            </div>
        </div>
    );
}
