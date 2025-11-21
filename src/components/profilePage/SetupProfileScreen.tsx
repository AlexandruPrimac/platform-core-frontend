import {Code2, Gamepad2} from 'lucide-react';
import Navbar from "../common/Navbar.tsx";

interface Props {
    selectedRole: 'player' | 'developer';
}

export default function SetupProfileScreen({selectedRole}: Props) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0f0a1a] via-[#1a0f2e] to-[#0f0a1a]">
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
        </div>
    );
}
