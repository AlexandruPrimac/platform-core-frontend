import {Search, Users} from 'lucide-react';

interface Props {
    handleSearch: () => void;
}

export default function InitialSearchState({handleSearch}: Props) {
    return (
        <div className="text-center space-y-6">
            <div className="flex justify-center mb-8">
                <div className="relative">
                    <div className="absolute inset-0 bg-primary rounded-full blur-2xl opacity-50"></div>
                    <div className="relative bg-gradient-to-br from-primary to-accent p-6 rounded-full">
                        <Users size={48} className="text-primary-foreground"/>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-2">Ready to Play?</h2>
                <p className="text-foreground/60">
                    Click search to find an opponent and start your match
                </p>
            </div>

            <button
                onClick={handleSearch}
                className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold py-4 px-6 rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all hover:scale-105 flex items-center justify-center gap-2 group"
            >
                <Search size={20} className="group-hover:rotate-12 transition-transform"/>
                Search for Opponent
            </button>
        </div>
    )
}
