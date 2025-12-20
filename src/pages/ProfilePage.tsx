import {useContext, useEffect, useState} from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import PlayerForm from "../components/profile/player/PlayerForm.tsx";
import PlayerProfileView from "../components/profile/player/PlayerProfileView.tsx";
import SecurityContext from "../context/security/SecurityContext.ts";
import {useCreatePlayer, usePlayer} from "../hooks/player/usePlayer.ts";
import type {CreatePlayerRequest} from "../model/player/player.ts";
import LoadingState from "../components/common/LoadingState.tsx";
import EmptyState from "../components/common/EmptyState.tsx";
import RoleSelectionView from "../components/profile/RoleSelectionView.tsx";
import {useSelectRole} from "../hooks/player/useSelectedRole.ts";
import DeveloperProfileView from "../components/profile/developer/DeveloperProfileView.tsx";
import AdminProfileView from "../components/profile/admin/AdminProfileView.tsx";
import type {ProfileRole, SelectableRole} from "../model/player/role.ts";

export default function ProfilePage() {
    const {loggedInUser, isInitialised, playerId} = useContext(SecurityContext);
    const [selectedRole, setSelectedRole] = useState<ProfileRole>("no_role");
    const [submitted, setSubmitted] = useState(false);
    const [viewMode, setViewMode] = useState<"view" | "edit">("view");
    const selectRoleMutation = useSelectRole();

    const createPlayerMutation = useCreatePlayer();
    const {data: playerData, isLoading: playerLoading, isError: playerError, error} = usePlayer(playerId || "");

    // Set user role on load
    useEffect(() => {
        if (!isInitialised || !loggedInUser) return;

        const role: ProfileRole = loggedInUser.roles.includes("admin")
            ? "admin"
            : loggedInUser.roles.includes("player")
                ? "player"
                : loggedInUser.roles.includes("developer")
                    ? "developer"
                    : "no_role";

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedRole(role);
        setSubmitted(role === "player" || role === "developer" || role === "admin");
    }, [loggedInUser, isInitialised]);

    const handleRoleSelect = async (role: SelectableRole) => {
        if (role === "player") {
            setSelectedRole("player");
            setSubmitted(false);
            return;
        }

        if (role === "developer") {
            try {
                await selectRoleMutation.mutateAsync("developer");
                window.location.reload();
            } catch (e) {
                console.error("Failed to select developer role", e);
                alert("Failed to select developer role. Please try again.");
            }
        }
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
                        <div
                            className="max-w-md mx-auto p-6 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-xl border border-red-500/20">
                            <h2 className="text-2xl font-bold mb-4 text-red-400">Error Loading Profile</h2>
                            <p className="text-muted-foreground mb-4">
                                Failed to load player profile. The backend may not be running or there's an issue with
                                the player data.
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
                        <PlayerProfileView
                            playerData={playerData}
                            selectedRole={selectedRole}
                            onEditClick={handleEditProfile}
                        />
                    </div>

                </main>

                <Footer/>
            </div>
        );
    }

    // Show admin profile view
    if (submitted && selectedRole === "admin") {
        return (
            <div>
                <Navbar/>
                <main className="min-h-screen bg-background">
                    <AdminProfileView email={loggedInUser?.email}/>
                </main>
                <Footer/>
            </div>
        );
    }

    // Show SetupProfileScreen for developers
    if (submitted && selectedRole === "developer") {
        return (
            <div>
                <Navbar/>
                <main className="min-h-screen bg-background">
                    <DeveloperProfileView email={loggedInUser?.email}/>
                </main>
                <Footer/>
            </div>
        );
    }

    // Default: show role selection for new users
    return (
        <RoleSelectionView
            selectedRole={selectedRole}
            onSelectRole={handleRoleSelect}
        />
    );
}