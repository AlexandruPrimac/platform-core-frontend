import {useContext, useEffect, useState} from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import PlayerForm from "../components/profilePage/PlayerForm";
import SetupProfileScreen from "../components/profilePage/SetupProfileScreen";
import ProfileView from "../components/profilePage/ProfileView";
import SecurityContext from "../context/SecurityContext";
import {useCreatePlayer, usePlayer} from "../hooks/usePlayer";
import type {CreatePlayerRequest} from "../model/player.ts";
import LoadingState from "../components/common/LoadingState.tsx";
import RoleSelectionView from "../components/profilePage/RoleSelectionView.tsx";
import {AxiosError} from "axios";
import {useNavigate} from "react-router-dom";

type RoleType = "player" | "developer" | "no_role";


export default function ProfilePage() {
    const {loggedInUser, isInitialised, playerId} = useContext(SecurityContext);
    const [selectedRole, setSelectedRole] = useState<RoleType>("no_role");
    const [submitted, setSubmitted] = useState(false);
    const [viewMode, setViewMode] = useState<"view" | "edit">("view");

    const navigate = useNavigate();

    const createPlayerMutation = useCreatePlayer();
    const {data: playerData, isLoading: playerLoading} = usePlayer(playerId || "");

    // Set user role on load based on Keycloak token
    useEffect(() => {
        if (!isInitialised || !loggedInUser) return;

        const role: RoleType = loggedInUser.roles.includes("developer") // Check Developer FIRST
            ? "developer"
            : loggedInUser.roles.includes("player")
                ? "player"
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
            email: loggedInUser.email,
            avatarUrl: data.pfp || "",
            bio: data.bio || "",
        };

        try {
            await createPlayerMutation.mutateAsync(payload);
            setSubmitted(true);
            setViewMode("view");
        } catch (error) {
            // Fix: Use AxiosError for type safety
            const err = error as AxiosError<{ message: string }>;
            console.error("Failed to create player:", err);
            alert(err.response?.data?.message || err.message || "Failed to create player");
        }
    };

    const handleEditProfile = () => {
        setViewMode("edit");
    };

    // 1. Show PlayerForm if role is selected but no profile exists yet (or in edit mode)
    if ((selectedRole === "player" || selectedRole === "developer") && (!submitted || viewMode === "edit")) {
        return <PlayerForm onSubmit={handlePlayerFormSubmit}/>;
    }

    // 2. Show Profile View for BOTH Players and Developers if data exists
    if (submitted && (selectedRole === "player" || selectedRole === "developer") && viewMode === "view") {
        if (playerLoading) {
            return <LoadingState/>;
        }

        // If data failed to load or doesn't exist, fallback to form
        if (!playerData) {
            return <PlayerForm onSubmit={handlePlayerFormSubmit}/>;
        }

        return (
            <div>
                <Navbar/>
                <main className="min-h-screen bg-background">

                    <div className="max-w-4xl mx-auto px-6 py-12">
                        <ProfileView
                            playerData={playerData}
                            selectedRole={selectedRole}
                            loggedInUser={loggedInUser}
                            onEditClick={handleEditProfile}
                        />

                        <div className="flex justify-center mt-10">
                            <button
                                onClick={() => navigate("/achievements")}
                                className="
                                    glass-effect
                                    border border-primary/30
                                    hover:border-primary/60
                                    px-6 py-3
                                    rounded-xl
                                    font-semibold
                                    text-white
                                    hover:scale-105
                                    transition-all
                                "
                            >
                                View Achievements
                            </button>
                        </div>
                    </div>

                </main>
                <Footer/>
            </div>
        );
    }

    // 3. Fallback: Only show Setup screen if something goes wrong or role is unknown state
    if (submitted && selectedRole === "developer") {
        return <SetupProfileScreen selectedRole={selectedRole}/>;
    }

    // 4. Default: Role Selection for brand new users
    return (
        <RoleSelectionView
            selectedRole={selectedRole}
            onSelectRole={handleRoleSelect}
        />
    );
}