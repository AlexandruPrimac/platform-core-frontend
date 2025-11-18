import {ArrowRight} from 'lucide-react'

export default function CallToAction() {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
                <div className="absolute top-1/4 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="glass-effect rounded-2xl p-12 md:p-16 border border-primary/40 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
                        Ready to Master Board Games?
                    </h2>
                    <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
                        Join thousands of players experiencing the next generation of board gaming. Play, compete, and
                        level up today.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/50 transition-all hover:scale-105 group">
                            Create Free Account
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
                        </button>
                        <button
                            className="px-8 py-4 border border-primary/50 text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors">
                            Learn More
                        </button>
                    </div>

                    <p className="text-sm text-foreground/50 mt-8">
                        No credit card required • Play for free • Join our community
                    </p>
                </div>
            </div>
        </section>
    )
}
