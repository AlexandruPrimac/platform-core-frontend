import {Gamepad2, PlusCircle} from "lucide-react";
import {Link} from "react-router-dom";

interface Props {
    email?: string;
}

export default function DeveloperProfileView({email}: Props) {
    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <div>
                <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center pt-25">
                <span
                    className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                    Developer Profile
                </span>
                </h1>
                <p className="text-muted-foreground text-center pb-10">
                    You can now publish and manage games on the platform.
                </p>
            </div>
            <div className="glass-effect rounded-2xl p-8 border border-border/50">

                <div className="mb-8">
                    <h2 className="text-lg font-semibold mb-2">Account</h2>
                    <p className="text-muted-foreground">
                        Logged in as <span className="font-medium">{email}</span>
                    </p>
                </div>

                <div className="border-t border-border/50 pt-6">
                    <h2 className="text-lg font-semibold mb-4">Next steps</h2>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="rounded-xl p-4 border border-border/50">
                            <Gamepad2 className="w-6 h-6 mb-2 text-primary"/>
                            <h3 className="font-semibold mb-1">Register a game</h3>
                            <p className="text-sm text-muted-foreground">
                                Create your first game and submit it for approval.
                            </p>
                        </div>

                        <div className="rounded-xl p-4 border border-border/50 flex flex-col justify-between">
                            <div>
                                <PlusCircle className="w-6 h-6 mb-2 text-primary"/>
                                <h3 className="font-semibold mb-1">Get started</h3>
                                <p className="text-sm text-muted-foreground">
                                    Go to the developer dashboard to begin.
                                </p>
                            </div>

                            <Link
                                to="/developer"
                                className="mt-4 inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-4 py-2 hover:bg-primary/90 transition"
                            >
                                Create Game
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
