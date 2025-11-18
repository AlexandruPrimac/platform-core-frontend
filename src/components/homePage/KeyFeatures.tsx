import {Award, Brain, ChevronDown, Gamepad2, TrendingUp, Users, Zap} from 'lucide-react'
import {useScrollAnimation} from "../../hooks/useScrollAnimation.tsx";
import {useState} from 'react';


const features = [
    {
        icon: Brain,
        title: 'AI-Powered Opponents',
        description: 'Play against intelligent AI opponents with variable skill levels and adaptive difficulty that grows with you.',
    },
    {
        icon: Users,
        title: 'Social Gaming',
        description: 'Invite friends, build your network, and compete in tournaments with integrated social features.',
    },
    {
        icon: TrendingUp,
        title: 'Smart Recommendations',
        description: 'Personalized game suggestions based on your playstyle and performance metrics.',
    },
    {
        icon: Zap,
        title: 'Real-Time Analytics',
        description: 'Track your progress with detailed stats, win rates, and achievement tracking across all games.',
    },
    {
        icon: Award,
        title: 'Achievement System',
        description: 'Unlock achievements, earn badges, and showcase your skills on your profile.',
    },
    {
        icon: Gamepad2,
        title: 'Game Replays',
        description: 'Review your games with complete replay functionality to analyze strategies and improve.',
    },
]

export default function KeyFeatures() {
    const {ref, isVisible} = useScrollAnimation()
    const [isOpen, setIsOpen] = useState(false)

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative" id="features">
            <div
                className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -translate-y-1/2"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-8">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="group inline-flex items-center gap-3 glass-effect rounded-2xl px-8 py-6 hover:border-purple-400/80 transition-all hover:shadow-lg hover:shadow-purple-500/10 w-full max-w-3xl mx-auto"
                    >
                        <div className="flex-1 text-left">
                            <h2 className="text-3xl md:text-4xl font-bold text-balance">
                                Why Choose <span className="text-purple-400">BanditGames</span>?
                            </h2>
                            <p className="text-foreground/60 text-lg mt-2">
                                Next-generation features designed to enhance your gaming experience
                            </p>
                        </div>
                        <ChevronDown
                            size={32}
                            className={`text-purple-400 transition-transform duration-300 flex-shrink-0 ${
                                isOpen ? 'rotate-180' : ''
                            }`}
                        />
                    </button>
                </div>

                <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
                        {features.map((feature, index) => {
                            const Icon = feature.icon
                            return (
                                <div
                                    key={index}
                                    className={`group liquid-glass rounded-xl p-8 hover:border-purple-400/80 transition-all hover:shadow-lg hover:shadow-purple-500/10 ${
                                        isVisible && isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                    }`}
                                    style={{
                                        transitionDelay: isVisible && isOpen ? `${index * 80}ms` : '0ms',
                                        transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
                                    }}
                                >
                                    <div className="relative mb-6">
                                        <div
                                            className="absolute inset-0 bg-purple-500/20 rounded-lg blur-lg group-hover:blur-xl transition-all opacity-0 group-hover:opacity-100"></div>
                                        <div
                                            className="relative bg-purple-500/10 w-14 h-14 rounded-lg flex items-center justify-center border border-purple-400/30 group-hover:border-purple-400/60 transition-colors">
                                            <Icon size={28} className="text-purple-400"/>
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                    <p className="text-foreground/70">{feature.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}