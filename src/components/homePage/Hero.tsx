import {Play, Sparkles} from 'lucide-react'
import {useScrollAnimation} from "../../hooks/useScrollAnimation.tsx";

export default function Hero() {
    const {ref, isVisible} = useScrollAnimation()

    return (
        <section ref={ref} className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div
                className="absolute top-1/2 left-1/2 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

            <div className={`max-w-6xl mx-auto relative z-10 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
                <div className="text-center">
                    {/* Badge */}
                    <div
                        className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-purple-500/10 border border-purple-400/30 rounded-full hover:border-purple-400/60 transition-colors">
                        <Sparkles size={16} className="text-purple-400"/>
                        <span className="text-sm text-purple-400 font-semibold">The Future of Board Gaming</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-balance">
                        Play Board Games{' '}
                        <span
                            className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
              Powered by AI
            </span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-xl md:text-2xl text-foreground/70 mb-8 max-w-3xl mx-auto text-balance">
                        Experience next-generation board gaming with intelligent AI opponents, social features, and a
                        vibrant community. Compete, learn, and dominate.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                        <button
                            className="px-8 py-3 bg-purple-500 text-white font-semibold rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/50 transition-all hover:scale-105">
                            <Play size={20}/>
                            Start Playing
                        </button>
                        <button
                            className="px-8 py-3 border border-blue-400/50 text-blue-400 rounded-lg font-semibold hover:bg-blue-500/10 transition-colors">
                            Watch Demo
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto">
                        <div className="glass-effect p-4 rounded-lg hover:border-purple-400/60 transition-colors">
                            <div className="text-2xl md:text-3xl font-bold text-purple-400">50K+</div>
                            <div className="text-sm text-foreground/60">Active Players</div>
                        </div>
                        <div className="glass-effect p-4 rounded-lg hover:border-blue-400/60 transition-colors">
                            <div className="text-2xl md:text-3xl font-bold text-blue-400">15+</div>
                            <div className="text-sm text-foreground/60">Board Games</div>
                        </div>
                        <div className="glass-effect p-4 rounded-lg hover:border-purple-400/60 transition-colors">
                            <div className="text-2xl md:text-3xl font-bold text-purple-400">AI Ready</div>
                            <div className="text-sm text-foreground/60">Every Game</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
