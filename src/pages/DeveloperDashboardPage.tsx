import {useState} from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import RegisterGameForm from "../components/gameRegistry/RegisterGameForm";
import {useMyGames} from "../hooks/games/useGameRegistry.ts";
import {Box, Code2, Plus} from "lucide-react";
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx";

export default function DeveloperDashboardPage() {
    const [showForm, setShowForm] = useState(false);
    const {data: games, isLoading} = useMyGames();

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 pb-12">

                <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center">
                    <span
                        className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                        Register a game
                    </span>
                </h1>
                <p className="text-muted-foreground mt-2 text-center">Manage your games and configurations.</p>

                <div className="max-w-5xl mx-auto ">
                    <div className="flex justify-between items-end mb-8">
                        <div>

                        </div>
                        <button onClick={() => setShowForm(!showForm)}
                                className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ">
                            {showForm ? 'Cancel' : <><Plus size={18}/> Register Game</>}
                        </button>
                    </div>

                    {showForm && (
                        <div className="mb-12 animate-in fade-in slide-in-from-top-4">
                            <RegisterGameForm onSuccess={() => setShowForm(false)}/>
                        </div>
                    )}

                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Code2
                        className="text-secondary"/> My Registered Games</h2>

                    {isLoading ? <div className="text-center py-10">Loading...</div> : (
                        <div className="grid gap-4">
                            {games?.length === 0 &&
                                <p className="text-muted-foreground italic">No games registered yet.</p>}
                            {games?.map(game => (
                                <div key={game.id}
                                     className="glass-effect p-6 rounded-xl border border-white/5 flex justify-between items-center">
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                                            <Box size={24}/>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">{game.name}</h3>
                                            <div className="flex gap-2 text-xs mt-1">
                                                <span className={`px-2 py-0.5 rounded-full border ${
                                                    game.status === 'ACTIVE' ? 'border-green-500/50 text-green-400 bg-green-500/10' :
                                                        game.status === 'DISABLED' ? 'border-red-500/50 text-red-400 bg-red-500/10' :
                                                            'border-yellow-500/50 text-yellow-400 bg-yellow-500/10'
                                                }`}>{game.status}</span>
                                                <span
                                                    className="bg-white/5 px-2 py-0.5 rounded text-muted-foreground">{game.genre}</span>
                                                <span
                                                    className="bg-white/5 px-2 py-0.5 rounded text-muted-foreground">€{game.price}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right text-xs font-mono text-muted-foreground">
                                        <p>In: {game.inboundChannel}</p>
                                        <p>Out: {game.outboundChannel}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    );
}