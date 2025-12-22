import {Settings, Users} from "lucide-react";
import {Link} from "react-router-dom";

interface Props {
    email?: string;
}

export default function AdminProfileView({email}: Props) {
    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <div>
                <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center pt-25">
                <span
                    className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                    Admin Profile
                </span>
                </h1>
                <p className="text-muted-foreground text-center pb-10">
                    Platform administration and moderation.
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
                    <h2 className="text-lg font-semibold mb-4">Administration</h2>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="rounded-xl p-4 border border-border/50">
                            <Users className="w-6 h-6 mb-2 text-primary"/>
                            <h3 className="font-semibold mb-1">User management</h3>
                            <p className="text-sm text-muted-foreground">
                                Manage the platform and the games.
                            </p>
                        </div>

                        <Link
                            to="/admin"
                            className="rounded-xl p-4 border border-border/50 flex flex-col justify-between hover:bg-accent/30 transition"
                        >
                            <div>
                                <Settings className="w-6 h-6 mb-2 text-primary"/>
                                <h3 className="font-semibold mb-1">Admin dashboard</h3>
                                <p className="text-sm text-muted-foreground">
                                    Go to the admin control panel.
                                </p>
                            </div>

                            <span
                                className="mt-4 inline-flex items-center justify-center rounded-lg bg-destructive text-destructive-foreground px-4 py-2">
                                Open Admin
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
