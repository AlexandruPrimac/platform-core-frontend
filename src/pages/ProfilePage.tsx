import {useContext, useEffect, useState} from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import RoleSelection from "../components/profilePage/RoleSelection";
import InfoText from "../components/profilePage/Info";
import PlayerForm from "../components/profilePage/PlayerForm";
import SetupProfileScreen from "../components/profilePage/SetupProfileScreen";
import SecurityContext from "../context/SecurityContext";
import {useCreatePlayer} from "../hooks/usePlayer";
import type {CreatePlayerRequest} from "../model/player.ts";

type RoleType = "player" | "developer" | "no_role";

export default function ProfilePage() {
    const {loggedInUser, isInitialised} = useContext(SecurityContext);
    const [selectedRole, setSelectedRole] = useState<RoleType>("no_role");
    const [submitted, setSubmitted] = useState(false);

    const createPlayerMutation = useCreatePlayer();

    // Set user role on load
    useEffect(() => {
        if (!isInitialised || !loggedInUser) return;

        const role: RoleType = loggedInUser.roles.includes("player")
            ? "player"
            : loggedInUser.roles.includes("developer")
                ? "developer"
                : "no_role";

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedRole(role);

        if (role === "player" || role === "developer") {
            setSubmitted(true);
        }
    }, [loggedInUser, isInitialised]);

    const handleRoleSelect = (role: "player" | "developer") => {
        setSelectedRole(role);
    };

    const handlePlayerFormSubmit = async (data: {
        displayName: string;
        pfp: string;
        bio: string;
    }) => {
        if (!loggedInUser) return;

        const payload: CreatePlayerRequest = {
            name: data.displayName,
            email: loggedInUser.email, // use Keycloak email
            avatarUrl: data.pfp || "", // optional
            bio: data.bio || "",
        };

        try {
            await createPlayerMutation.mutateAsync(payload);
            setSubmitted(true);
        } catch (err: any) {
            console.error("Failed to create player:", err);
            alert(err.response?.data?.message || err.message || "Failed to create player");
        }
    };


    // Show PlayerForm if player role not submitted
    if (selectedRole === "player" && !submitted) {
        return <PlayerForm onSubmit={handlePlayerFormSubmit}/>;
    }

    // Show SetupProfileScreen for submitted players or developers
    if (submitted && (selectedRole === "player" || selectedRole === "developer")) {
        return <SetupProfileScreen selectedRole={selectedRole}/>;
    }

    // Default: show role selection for new users
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0f0a1a] via-[#1a0f2e] to-[#0f0a1a]">
            <Navbar/>
            <main className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-center text-4xl sm:text-5xl font-bold text-balance mb-6">
                        Choose Your Path
                    </h1>
                    <p className="text-center text-lg text-muted-foreground mb-12">
                        Welcome to BanditGames! Pick your role to start your journey.
                    </p>

                    <RoleSelection
                        selectedRole={selectedRole === "no_role" ? null : selectedRole}
                        onSelectRole={handleRoleSelect}
                    />
                    <InfoText/>
                </div>
            </main>
            <Footer/>
        </div>
    );
}
