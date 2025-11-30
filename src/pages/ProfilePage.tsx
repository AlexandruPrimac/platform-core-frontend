import {useContext, useEffect, useState} from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import RoleSelection from "../components/profilePage/RoleSelection";
import InfoText from "../components/profilePage/Info";
import PlayerForm from "../components/profilePage/PlayerForm";
import SetupProfileScreen from "../components/profilePage/SetupProfileScreen";
import SecurityContext from "../context/SecurityContext";
import {useCreatePlayer, usePlayer} from "../hooks/usePlayer";
import type {CreatePlayerRequest} from "../model/player.ts";


type RoleType = "player" | "developer" | "no_role";

export default function ProfilePage() {
    const {loggedInUser, isInitialised, playerId} = useContext(SecurityContext);
    const [selectedRole, setSelectedRole] = useState<RoleType>("no_role");
    const [submitted, setSubmitted] = useState(false);
    const [viewMode, setViewMode] = useState<"view" | "edit">("view");

    const createPlayerMutation = useCreatePlayer();

    // Fetch player data if user has player role
    const {data: playerData, isLoading: playerLoading} = usePlayer(
        playerId || "",
    );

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

    // Show PlayerForm if player role not submitted OR in edit mode
    if (selectedRole === "player" && (!submitted || viewMode === "edit")) {
        return <PlayerForm onSubmit={handlePlayerFormSubmit}/>;
    }

    // Show profile view for players with existing data
    if (submitted && selectedRole === "player" && viewMode === "view") {
        if (playerLoading) {
            return (
                <div>
                    <Navbar/>
                    <main className="bg-transparent min-h-screen flex items-center justify-center">
                        <div className="text-center">
                            <div
                                className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mx-auto mb-4"></div>
                            <p className="text-muted-foreground">Loading profile...</p>
                        </div>
                    </main>
                    <Footer/>
                </div>
            );
        }

        if (!playerData) {
            return (
                <div>
                    <Navbar/>
                    <main className="bg-transparent min-h-screen flex items-center justify-center">
                        <div className="text-center">
                            <p className="text-muted-foreground">No profile data found</p>
                        </div>
                    </main>
                    <Footer/>
                </div>
            );
        }

        return (
            <div>
                <Navbar/>
                <main className="bg-transparent min-h-screen py-12 px-4">
                    <div className="max-w-4xl mx-auto">
                        {/* Profile Header */}
                        <div
                            className="bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-violet-500/10 rounded-2xl p-8 mb-8 border border-purple-500/20">
                            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                                {/* Avatar */}
                                <div className="relative">
                                    <img
                                        src={playerData.avatarUrl || "https://via.placeholder.com/150"}
                                        alt={playerData.name}
                                        className="w-32 h-32 rounded-full object-cover border-4 border-purple-400/50"
                                    />
                                </div>

                                {/* User Info */}
                                <div className="flex-1 text-center md:text-left">
                                    <h1 className="text-4xl font-bold mb-2">
                                        <span
                                            className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                                            {playerData.name}
                                        </span>
                                    </h1>
                                    {playerData.discriminator && (
                                        <p className="text-muted-foreground text-lg mb-1">
                                            #{playerData.discriminator}
                                        </p>
                                    )}
                                    <p className="text-muted-foreground mb-4">
                                        {playerData.email}
                                    </p>

                                    <button
                                        onClick={() => setViewMode("edit")}
                                        className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
                                    >
                                        Edit Profile
                                    </button>
                                </div>
                            </div>

                            {/* Bio Section */}
                            {playerData.bio && (
                                <div className="mt-6 pt-6 border-t border-purple-500/20">
                                    <h2 className="text-xl font-semibold mb-2 text-purple-400">
                                        About Me
                                    </h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {playerData.bio}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div
                                className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-xl p-6 border border-purple-500/10">
                                <h3 className="text-sm font-medium text-muted-foreground mb-2">
                                    Player ID
                                </h3>
                                <p className="text-lg font-semibold truncate">
                                    {playerData.id}
                                </p>
                            </div>

                            <div
                                className="bg-gradient-to-br from-blue-500/5 to-violet-500/5 rounded-xl p-6 border border-blue-500/10">
                                <h3 className="text-sm font-medium text-muted-foreground mb-2">
                                    Account Type
                                </h3>
                                <p className="text-lg font-semibold capitalize">
                                    {selectedRole}
                                </p>
                            </div>

                            <div
                                className="bg-gradient-to-br from-violet-500/5 to-purple-500/5 rounded-xl p-6 border border-violet-500/10">
                                <h3 className="text-sm font-medium text-muted-foreground mb-2">
                                    Status
                                </h3>
                                <p className="text-lg font-semibold text-green-400">
                                    Active
                                </p>
                            </div>
                        </div>

                        {/* Additional Info Cards */}
                        <div
                            className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-xl p-6 border border-purple-500/10">
                            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                                Profile Details
                            </h2>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center py-3 border-b border-purple-500/10">
                                    <span className="text-muted-foreground">Display Name</span>
                                    <span className="font-medium">{playerData.name}</span>
                                </div>
                                {playerData.discriminator && (
                                    <div
                                        className="flex justify-between items-center py-3 border-b border-purple-500/10">
                                        <span className="text-muted-foreground">Discriminator</span>
                                        <span className="font-medium">#{playerData.discriminator}</span>
                                    </div>
                                )}
                                <div className="flex justify-between items-center py-3 border-b border-purple-500/10">
                                    <span className="text-muted-foreground">Email</span>
                                    <span className="font-medium">{playerData.email}</span>
                                </div>
                                <div className="flex justify-between items-center py-3">
                                    <span className="text-muted-foreground">Role</span>
                                    <span className="font-medium capitalize">{playerData.role || selectedRole}</span>
                                </div>
                            </div>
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