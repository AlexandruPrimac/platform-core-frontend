import {ArrowRight} from 'lucide-react'
import {Link} from "react-router-dom";

export default function CallToAction() {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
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
                        <Link
                            to="/profile"
                            className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/50 transition-all hover:scale-105 group">
                            Create Free Account
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
                        </Link>
                    </div>

                    <p className="text-sm text-foreground/50 mt-8">
                        No credit card required • Play for free • Join our community
                    </p>
                </div>
            </div>
        </section>
    )
}
