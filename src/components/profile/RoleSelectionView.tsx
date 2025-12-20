import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import RoleSelection from "./RoleSelection";
import InfoText from "./Info";
import type {ProfileRole, SelectableRole} from "../../model/player/role.ts";

interface RoleSelectionViewProps {
    selectedRole: ProfileRole;
    onSelectRole: (role: SelectableRole) => void;
}

export default function RoleSelectionView({selectedRole, onSelectRole}: RoleSelectionViewProps) {
    const selectableRole: SelectableRole | null =
        selectedRole === "player" || selectedRole === "developer"
            ? selectedRole
            : null;
    return (
        <div>
            <Navbar/>
            <main className="bg-transparent">
                <div className="max-w-4xl mx-auto pt-25">
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center">
                        <span
                            className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                            Choose your path
                        </span>
                    </h1>
                    <p className="text-center text-lg text-muted-foreground mb-12">
                        Welcome to BanditGames! Pick your role to start your journey.
                    </p>

                    <RoleSelection
                        selectedRole={selectableRole}
                        onSelectRole={onSelectRole}
                    />
                    <InfoText/>
                </div>
            </main>
            <Footer/>
        </div>
    );
}