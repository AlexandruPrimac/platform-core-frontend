import {useContext, useEffect, useState} from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import PlayerForm from "../components/profilePage/PlayerForm";
import SetupProfileScreen from "../components/profilePage/SetupProfileScreen";
import ProfileView from "../components/profilePage/ProfileView";
import SecurityContext from "../context/SecurityContext";
import {useCreatePlayer, usePlayer} from "../hooks/usePlayer";
import type {CreatePlayerRequest} from "../model/player.ts";
import LoadingState from "../components/profilePage/LoadingState.tsx";
import EmptyState from "../components/profilePage/EmptyState.tsx";
import RoleSelectionView from "../components/profilePage/RoleSelectionView.tsx";

type RoleType = "player" | "developer" | "no_role";

export default function ProfilePage() {
    const {loggedInUser, isInitialised, playerId} = useContext(SecurityContext);
    const [selectedRole, setSelectedRole] = useState<RoleType>("no_role");
    const [submitted, setSubmitted] = useState(false);
    const [viewMode, setViewMode] = useState<"view" | "edit">("view");

    const createPlayerMutation = useCreatePlayer();
    const {data: playerData, isLoading: playerLoading} = usePlayer(playerId || "");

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

        if (!playerData) {
            return <EmptyState/>;
        }

        return (
            <div>
                <Navbar/>
                <main className="bg-transparent min-h-screen py-12 px-4">
                    <ProfileView
                        playerData={playerData}
                        selectedRole={selectedRole}
                        onEditClick={handleEditProfile}
                    />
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