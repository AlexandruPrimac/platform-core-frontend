import {useState} from 'react';
import PlayerForm from "../components/profilePage/PlayerForm.tsx";
import SetupProfileScreen from "../components/profilePage/SetupProfileScreen.tsx";
import Navbar from "../components/common/Navbar.tsx";
import RoleSelection from "../components/profilePage/RoleSelection.tsx";
import InfoText from "../components/profilePage/Info.tsx";
import Footer from "../components/common/Footer.tsx";


export default function ProfilePage() {
    const [selectedRole, setSelectedRole] = useState<'player' | 'developer' | null>(null);
    const [submitted, setSubmitted] = useState(false);

    const handleRoleSelect = (role: 'player' | 'developer') => {
        setSelectedRole(role);
    };

    const handlePlayerFormSubmit = (data: { displayName: string; pfp: string; bio: string }) => {
        console.log('Player form submitted:', data);
        setSubmitted(true);
        // Later: send data + role to backend
    };

    if (selectedRole === 'player' && !submitted) {
        return <PlayerForm onSubmit={handlePlayerFormSubmit}/>;
    }

    if (submitted && selectedRole) {
        return (
            <SetupProfileScreen selectedRole={selectedRole}/>);
    }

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

                    <RoleSelection selectedRole={selectedRole} onSelectRole={handleRoleSelect}/>
                    <InfoText/>
                </div>
            </main>
            <Footer/>
        </div>
    );
}
