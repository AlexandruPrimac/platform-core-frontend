import {useContext, useEffect, useState} from 'react';
import PlayerForm from "../components/profilePage/PlayerForm.tsx";
import SetupProfileScreen from "../components/profilePage/SetupProfileScreen.tsx";
import Navbar from "../components/common/Navbar.tsx";
import RoleSelection from "../components/profilePage/RoleSelection.tsx";
import InfoText from "../components/profilePage/Info.tsx";
import Footer from "../components/common/Footer.tsx";
import SecurityContext from "../context/SecurityContext.ts";

type RoleType = 'player' | 'developer' | 'no_role';

export default function ProfilePage() {
    const {loggedInUser, isInitialised} = useContext(SecurityContext);

    const [selectedRole, setSelectedRole] = useState<RoleType>('no_role');
    const [submitted, setSubmitted] = useState(false);

    // Set role and submitted state based on Keycloak user info
    useEffect(() => {
        if (!isInitialised) return;

        if (loggedInUser) {
            const role: RoleType = loggedInUser.roles.includes('player')
                ? 'player'
                : loggedInUser.roles.includes('developer')
                    ? 'developer'
                    : 'no_role';
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setSelectedRole(role);

            // If user already has a role, mark as submitted so they skip role selection
            if (role === 'player' || role === 'developer') {
                setSubmitted(true);
            }
        }
    }, [loggedInUser, isInitialised]);

    const handleRoleSelect = (role: 'player' | 'developer') => {
        setSelectedRole(role);
    };

    const handlePlayerFormSubmit = (data: { displayName: string; pfp: string; bio: string }) => {
        console.log('Player form submitted:', data);
        setSubmitted(true);
        // TODO: send data + role to backend
    };

    // PlayerForm is only for players who have not submitted yet
    if (selectedRole === 'player' && !submitted) {
        return <PlayerForm onSubmit={handlePlayerFormSubmit}/>;
    }

    // SetupProfileScreen for players who submitted or developers
    if (submitted && (selectedRole === 'player' || selectedRole === 'developer')) {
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
                        selectedRole={selectedRole === 'no_role' ? null : selectedRole}
                        onSelectRole={handleRoleSelect}
                    />
                    <InfoText/>
                </div>
            </main>
            <Footer/>
        </div>
    );
}
