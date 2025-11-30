import {Code2, Gamepad2} from 'lucide-react';
import Navbar from "../common/Navbar.tsx";
import Footer from "../common/Footer.tsx";

interface Props {
    selectedRole: 'player' | 'developer';
}

export default function SetupProfileScreen({selectedRole}: Props) {
    return (
        <div className="bg-transparent">
            <Navbar/>
            <main className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] text-center">
                <div className="mb-6">
                    {selectedRole === 'player' ? (
                        <Gamepad2 className="w-12 h-12 text-primary"/>
                    ) : (
                        <Code2 className="w-12 h-12 text-secondary"/>
                    )}
                </div>
                <h2 className="text-2xl font-bold mb-2">Setting up your profile</h2>
                <p className="text-muted-foreground">
                    {selectedRole === 'player'
                        ? 'Welcome, Player! Getting ready for epic battles...'
                        : 'Welcome, Developer! Preparing your creation workspace...'}
                </p>
            </main>
            <Footer/>
        </div>
    );
}
