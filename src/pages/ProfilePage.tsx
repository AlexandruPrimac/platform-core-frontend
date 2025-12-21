import {useContext, useEffect, useState} from "react";
import SecurityContext from "../context/security/SecurityContext.ts";
// Layout components
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

// Common UI components
import LoadingState from "../components/common/LoadingState.tsx";
import EmptyState from "../components/common/EmptyState.tsx";
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx";

// Profile components
import PlayerForm from "../components/profile/player/PlayerForm.tsx";
import PlayerProfileView from "../components/profile/player/PlayerProfileView.tsx";
import RoleSelectionView from "../components/profile/RoleSelectionView.tsx";
import DeveloperProfileView from "../components/profile/developer/DeveloperProfileView.tsx";
import AdminProfileView from "../components/profile/admin/AdminProfileView.tsx";

// Hooks
import {useCreatePlayer, usePlayer} from "../hooks/player/usePlayer.ts";
import {useSelectRole} from "../hooks/player/useSelectedRole.ts";

// Types
import type {CreatePlayerRequest} from "../model/player/player.ts";
import type {ProfileRole, SelectableRole} from "../model/player/role.ts";

/**
 * ProfilePage
 *
 * Handles:
 * - Role resolution from authenticated user
 * - Player profile creation & viewing
 * - Developer/Admin profile routing
 * - Conditional rendering based on role and profile state
 */
export default function ProfilePage() {

    // Security context provides authenticated user info and playerId
    const {loggedInUser, isInitialised, playerId} = useContext(SecurityContext);

    // Currently selected profile role (derived from user roles on init)
    const [selectedRole, setSelectedRole] = useState<ProfileRole>("no_role");

    // Tracks whether the profile setup for the role is completed
    const [submitted, setSubmitted] = useState(false);

    // Player profile UI mode (view existing profile or edit/create)
    const [viewMode, setViewMode] = useState<"view" | "edit">("view");

    // Mutation hook for selecting developer role
    const selectRoleMutation = useSelectRole();

    // Mutation hook for creating a player profile
    const createPlayerMutation = useCreatePlayer();

    // Fetch player profile data (if playerId exists)
    const {
        data: playerData,
        isLoading: playerLoading,
        isError: playerError,
        error
    } = usePlayer(playerId || "");

    /**
     * On initial load:
     * - Determine highest-priority role from user roles
     * - Mark profile as submitted if role already exists
     */
    useEffect(() => {
        if (!isInitialised || !loggedInUser) return;

        const role: ProfileRole = loggedInUser.roles.includes("admin")
            ? "admin"
            : loggedInUser.roles.includes("player")
                ? "player"
                : loggedInUser.roles.includes("developer")
                    ? "developer"
                    : "no_role";

        // Store resolved role in local state
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedRole(role);

        // Mark profile as submitted for roles that do not require setup
        setSubmitted(role === "player" || role === "developer" || role === "admin");
    }, [loggedInUser, isInitialised]);

    /**
     * Handles role selection for users without an existing role
     */
    const handleRoleSelect = async (role: SelectableRole) => {

        // Player role requires profile creation, switch to edit mode
        if (role === "player") {
            setSelectedRole("player");
            setSubmitted(false);
            return;
        }

        // Developer role is persisted server-side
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

    /**
     * Handles submission of the player profile creation form
     */
    const handlePlayerFormSubmit = async (data: {
        displayName: string;
        pfp: string;
        bio: string;
    }) => {
        if (!loggedInUser) return;

        // Map form data to API payload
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

    /**
     * Switch player profile into edit mode
     */
    const handleEditProfile = () => {
        setViewMode("edit");
    };

    /**
     * Render PlayerForm when:
     * - Player role is selected
     * - Profile not yet submitted OR user is editing
     */
    if (selectedRole === "player" && (!submitted || viewMode === "edit")) {
        return <PlayerForm onSubmit={handlePlayerFormSubmit}/>;
    }

    /**
     * Render player profile view when:
     * - Profile exists
     * - Player role selected
     * - View mode enabled
     */
    if (submitted && selectedRole === "player" && viewMode === "view") {

        // Loading state while fetching profile data
        if (playerLoading) {
            return <LoadingState/>;
        }

        // Error state if profile fetch fails
        if (playerError) {
            return (
                <div>
                    <Navbar/>
                    <main className="min-h-screen bg-background flex items-center justify-center">
                        <div
                            className="max-w-md mx-auto p-6 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-xl border border-red-500/20">
                            <h2 className="text-2xl font-bold mb-4 text-red-400">
                                Error Loading Profile
                            </h2>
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

        // Empty state if no player data exists
        if (!playerData) {
            return <EmptyState/>;
        }

        // Render player profile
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
                <ChatbotFloatingButton/>
                <Footer/>
            </div>
        );
    }

    /**
     * Render admin profile view
     */
    if (submitted && selectedRole === "admin") {
        return (
            <div>
                <Navbar/>
                <main className="min-h-screen bg-background">
                    <AdminProfileView email={loggedInUser?.email}/>
                </main>
                <ChatbotFloatingButton/>
                <Footer/>
            </div>
        );
    }

    /**
     * Render developer profile view
     */
    if (submitted && selectedRole === "developer") {
        return (
            <div>
                <Navbar/>
                <main className="min-h-screen bg-background">
                    <DeveloperProfileView email={loggedInUser?.email}/>
                </main>
                <ChatbotFloatingButton/>
                <Footer/>
            </div>
        );
    }

    /**
     * Default view for users without a role
     */
    return (
        <RoleSelectionView
            selectedRole={selectedRole}
            onSelectRole={handleRoleSelect}
        />
    );
}
