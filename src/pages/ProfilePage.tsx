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
import EmptyState from "../components/common/EmptyState.tsx";
import RoleSelectionView from "../components/profilePage/RoleSelectionView.tsx";
import {useNavigate} from "react-router-dom";

type RoleType = "player" | "developer" | "no_role";


export default function ProfilePage() {
    const {loggedInUser, isInitialised, playerId} = useContext(SecurityContext);
    const [selectedRole, setSelectedRole] = useState<RoleType>("no_role");
    const [submitted, setSubmitted] = useState(false);
    const [viewMode, setViewMode] = useState<"view" | "edit">("view");

    const navigate = useNavigate();

    const createPlayerMutation = useCreatePlayer();
    const {data: playerData, isLoading: playerLoading, isError: playerError, error} = usePlayer(playerId || "");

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
            email: loggedInUser.email,
            avatarUrl: data.pfp || "",
            bio: data.bio || "",
        };

        try {
            await createPlayerMutation.mutateAsync(payload);
            setSubmitted(true);
            setViewMode("view");
        } catch (err: any) {
            console.error("Failed to create player:", err);
            alert(err.response?.data?.message || err.message || "Failed to create player");
        }
    };

    const handleEditProfile = () => {
        setViewMode("edit");
    };

    // Show PlayerForm if player role not submitted OR in edit mode
    if (selectedRole === "player" && (!submitted || viewMode === "edit")) {
        return <PlayerForm onSubmit={handlePlayerFormSubmit}/>;
    }

    // Show profile view for players with existing data
    if (submitted && selectedRole === "player" && viewMode === "view") {
        if (playerLoading) {
            return <LoadingState/>;
        }

        if (playerError) {
            return (
                <div>
                    <Navbar/>
                    <main className="min-h-screen bg-background flex items-center justify-center">
                        <div className="max-w-md mx-auto p-6 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-xl border border-red-500/20">
                            <h2 className="text-2xl font-bold mb-4 text-red-400">Error Loading Profile</h2>
                            <p className="text-muted-foreground mb-4">
                                Failed to load player profile. The backend may not be running or there's an issue with the player data.
                            </p>
                            <p className="text-sm text-muted-foreground mb-4">
                                Error: {error?.message || "Unknown error"}
                            </p>
                            <button
                                onClick={() => window.location.reload()}
                                className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                            >
                                Retry
                            </button>
                        </div>
                    </main>
                    <Footer/>
                </div>
            );
        }

        if (!playerData) {
            return <EmptyState/>;
        }

        return (
            <div>
                <Navbar/>
                <main className="min-h-screen bg-background">

                    <div className="max-w-4xl mx-auto px-6 py-12">
                        <ProfileView
                            playerData={playerData}
                            selectedRole={selectedRole}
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

    // Show SetupProfileScreen for developers
    if (submitted && selectedRole === "developer") {
        return <SetupProfileScreen selectedRole={selectedRole}/>;
    }

    // Default: show role selection for new users
    return (
        <RoleSelectionView
            selectedRole={selectedRole}
            onSelectRole={handleRoleSelect}
        />
    );
}