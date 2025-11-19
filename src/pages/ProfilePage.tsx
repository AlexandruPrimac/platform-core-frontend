import {useState} from 'react';
import Navbar from "../components/common/Navbar.tsx";
import RoleSelection from "../components/profilePage/RoleSelection.tsx";
import Header from "../components/profilePage/Header.tsx";
import InfoText from "../components/profilePage/Info.tsx";
import Footer from "../components/common/Footer.tsx";


export default function ProfilePage() {
    const [selectedRole, setSelectedRole] = useState<'player' | 'developer' | null>(null);
    const [submitted, setSubmitted] = useState(false);

    const handleRoleSelect = (role: 'player' | 'developer') => {
        setSelectedRole(role);
        setSubmitted(true);
        setTimeout(() => {
            console.log(`User selected role: ${role}`);
        }, 1500);
    };

    if (submitted) {
        return <RoleSelection selectedRole={selectedRole}/>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0f0a1a] via-[#1a0f2e] to-[#0f0a1a]">
            <Navbar/>
            <main className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <Header/>
                    <RoleSelection selectedRole={selectedRole} onSelectRole="player"/>
                    <InfoText/>
                </div>
            </main>
            <Footer/>
        </div>
    );
}
