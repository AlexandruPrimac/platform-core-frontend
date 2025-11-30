import {Award, Brain, ChevronDown, Gamepad2, Shield, Target, TrendingUp, Users, Zap} from 'lucide-react'
import {useScrollAnimation} from "../../hooks/useScrollAnimation.ts";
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

const aiFeatures = [
    {
        icon: Brain,
        title: 'Machine Learning Models',
        description: 'Advanced ML models analyze gameplay patterns, predict win probabilities, and provide move suggestions based on thousands of game simulations.',
    },
    {
        icon: Target,
        title: 'Dynamic Difficulty',
        description: 'AI opponents automatically adjust their skill level based on your performance, ensuring challenging yet enjoyable gameplay.',
    },
    {
        icon: TrendingUp,
        title: 'Predictive Analytics',
        description: 'Our models evaluate game states in real-time, offering insights into position strength and optimal strategies.',
    },
]

const platformFeatures = [
    {
        icon: Shield,
        title: 'Enterprise Security',
        description: 'Built with Spring Boot and secured with Keycloak SSO, ensuring your data and gameplay are protected.',
    },
    {
        icon: Zap,
        title: 'Modern Architecture',
        description: 'Microservices architecture with RabbitMQ messaging, PostgreSQL database, and React frontend for seamless performance.',
    },
    {
        icon: Gamepad2,
        title: 'Extensiblee Platform',
        description: 'Easy integration of new games through our documented API and SDK, with support for external game integration.',
    },
]

export default function KeyFeatures() {
    const {ref: ref1, isVisible: isVisible1} = useScrollAnimation()
    const {ref: ref2, isVisible: isVisible2} = useScrollAnimation()
    const {ref: ref3, isVisible: isVisible3} = useScrollAnimation()

    const [isOpen1, setIsOpen1] = useState(false)
    const [isOpen2, setIsOpen2] = useState(false)
    const [isOpen3, setIsOpen3] = useState(false)

    return (
        <section className="py-32 px-4 sm:px-6 lg:px-8 relative" id="features">
            <div className="max-w-6xl mx-auto relative z-10 space-y-6">
                <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center">
                            <span
                                className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                               About us
                            </span>
                </h1>
                {/* First Question - Why Choose BanditGames */}
                <div className="text-center">
                    <button
                        onClick={() => setIsOpen1(!isOpen1)}
                        className="group inline-flex items-center gap-3 liquid-glass rounded-2xl px-8 py-6 hover:border-purple-400/80 transition-all hover:shadow-lg hover:shadow-purple-500/10 w-full max-w-3xl mx-auto"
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
                                isOpen1 ? 'rotate-180' : ''
                            }`}
                        />
                    </button>
                </div>

                <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        isOpen1 ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                    <div ref={ref1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
                        {features.map((feature, index) => {
                            const Icon = feature.icon
                            return (
                                <div
                                    key={index}
                                    className={`group liquid-glass rounded-xl p-8 hover:border-purple-400/80 transition-all hover:shadow-lg hover:shadow-purple-500/10 ${
                                        isVisible1 && isOpen1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                    }`}
                                    style={{
                                        transitionDelay: isVisible1 && isOpen1 ? `${index * 80}ms` : '0ms',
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

                {/* Second Question - AI & Machine Learning */}
                <div className="text-center">
                    <button
                        onClick={() => setIsOpen2(!isOpen2)}
                        className="group inline-flex items-center gap-3 liquid-glass rounded-2xl px-8 py-6 hover:border-purple-400/80 transition-all hover:shadow-lg hover:shadow-purple-500/10 w-full max-w-3xl mx-auto"
                    >
                        <div className="flex-1 text-left">
                            <h2 className="text-3xl md:text-4xl font-bold text-balance">
                                How Does Our <span className="text-purple-400">AI</span> Work?
                            </h2>
                            <p className="text-foreground/60 text-lg mt-2">
                                Powered by advanced machine learning and intelligent algorithms
                            </p>
                        </div>
                        <ChevronDown
                            size={32}
                            className={`text-purple-400 transition-transform duration-300 flex-shrink-0 ${
                                isOpen2 ? 'rotate-180' : ''
                            }`}
                        />
                    </button>
                </div>

                <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        isOpen2 ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                    <div ref={ref2} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
                        {aiFeatures.map((feature, index) => {
                            const Icon = feature.icon
                            return (
                                <div
                                    key={index}
                                    className={`group liquid-glass rounded-xl p-8 hover:border-purple-400/80 transition-all hover:shadow-lg hover:shadow-purple-500/10 ${
                                        isVisible2 && isOpen2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                    }`}
                                    style={{
                                        transitionDelay: isVisible2 && isOpen2 ? `${index * 80}ms` : '0ms',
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

                {/* Third Question - Platform Technology */}
                <div className="text-center">
                    <button
                        onClick={() => setIsOpen3(!isOpen3)}
                        className="group inline-flex items-center gap-3 liquid-glass rounded-2xl px-8 py-6 hover:border-purple-400/80 transition-all hover:shadow-lg hover:shadow-purple-500/10 w-full max-w-3xl mx-auto"
                    >
                        <div className="flex-1 text-left">
                            <h2 className="text-3xl md:text-4xl font-bold text-balance">
                                What <span className="text-purple-400">Technology</span> Powers the Platform?
                            </h2>
                            <p className="text-foreground/60 text-lg mt-2">
                                Enterprise-grade architecture built for performance and scalability
                            </p>
                        </div>
                        <ChevronDown
                            size={32}
                            className={`text-purple-400 transition-transform duration-300 flex-shrink-0 ${
                                isOpen3 ? 'rotate-180' : ''
                            }`}
                        />
                    </button>
                </div>

                <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        isOpen3 ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                    <div ref={ref3} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
                        {platformFeatures.map((feature, index) => {
                            const Icon = feature.icon
                            return (
                                <div
                                    key={index}
                                    className={`group liquid-glass rounded-xl p-8 hover:border-purple-400/80 transition-all hover:shadow-lg hover:shadow-purple-500/10 ${
                                        isVisible3 && isOpen3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                    }`}
                                    style={{
                                        transitionDelay: isVisible3 && isOpen3 ? `${index * 80}ms` : '0ms',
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