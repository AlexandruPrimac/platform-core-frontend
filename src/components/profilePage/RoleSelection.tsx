import {Code2, Gamepad2} from 'lucide-react';

interface Props {
    selectedRole: 'player' | 'developer' | null;
}

export default function RoleSelection({selectedRole}: Props) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0f0a1a] via-[#1a0f2e] to-[#0f0a1a]">
            <main className="flex items-center justify-center min-h-[calc(100vh-80px)]">
                <div className="text-center">
                    <div className="mb-6 inline-block">
                        <div className="relative w-24 h-24">
                            <div
                                className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-accent animate-spin"></div>
                            <div
                                className="absolute inset-2 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                                {selectedRole === 'player' ? (
                                    <Gamepad2 className="w-12 h-12 text-primary"/>
                                ) : (
                                    <Code2 className="w-12 h-12 text-primary"/>
                                )}
                            </div>
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground mb-3">Setting up your profile</h2>
                    <p className="text-muted-foreground">
                        {selectedRole === 'player'
                            ? 'Welcome, Player! Getting ready for epic battles...'
                            : 'Welcome, Developer! Preparing your creation workspace...'}
                    </p>
                </div>
            </main>
        </div>
    );
}
