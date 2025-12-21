import RoleCard from "./RoleCard";
import type {SelectableRole} from "../../model/player/role.ts";

interface Props {
    selectedRole: SelectableRole | null;
    onSelectRole: (role: SelectableRole) => void;
}

export default function RoleSelection({selectedRole, onSelectRole}: Props) {
    return (
        <div className="grid md:grid-cols-2 gap-8 mb-12">
            <RoleCard
                role="player"
                selected={selectedRole === "player"}
                onClick={() => onSelectRole("player")}
            />
            <RoleCard
                role="developer"
                selected={selectedRole === "developer"}
                onClick={() => onSelectRole("developer")}
            />
        </div>
    );
}
