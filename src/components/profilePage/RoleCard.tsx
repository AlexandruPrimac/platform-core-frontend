import {ArrowRight, Code2, Gamepad2, Zap} from 'lucide-react';

interface RoleCardProps {
    role: 'player' | 'developer';
    selected: boolean;
    onClick: () => void;
}

const roleData = {
    player: {
        title: 'Player',
        icon: <Gamepad2 className="w-8 h-8 text-primary"/>,
        features: [
            'Play board games with AI',
            'Unlock achievements',
            'Join the community',
            'Track your stats',
        ],
        color: 'primary',
        buttonText: 'Play Now',
    },
    developer: {
        title: 'Developer',
        icon: <Code2 className="w-8 h-8 text-secondary"/>,
        features: [
            'Publish your games',
            'Use AI & ML tools',
            'View player analytics',
            'Monetize your creation',
        ],
        color: 'secondary',
        buttonText: 'Start Building',
    },
};

export default function RoleCard({role, selected, onClick}: RoleCardProps) {
    const {title, icon, features, color, buttonText} = roleData[role];

    return (
        <div
            className={`group cursor-pointer transition-all duration-700`}
            onClick={onClick}
        >
            <div
                className={`relative h-full p-8 rounded-2xl transition-all duration-500 ${
                    selected
                        ? `glass-effect scale-105 ring-2 ring-${color}`
                        : `glass-effect hover:scale-105 hover:ring-2 hover:ring-${color}/50`
                }`}
            >
                <div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                    <div className="mb-6">
                        <div
                            className="inline-block p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                            {icon}
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">{title}</h2>
                    <div className="space-y-3 mb-8">
                        {features.map((f, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                                <Zap className={`w-5 h-5 text-${color} flex-shrink-0`}/>
                                <span className="text-sm text-foreground">{f}</span>
                            </div>
                        ))}
                    </div>
                    <div
                        className={`flex items-center gap-2 text-${color} font-semibold group-hover:gap-3 transition-all`}>
                        {buttonText} <ArrowRight className="w-5 h-5"/>
                    </div>
                </div>
            </div>
        </div>
    );
}
