import {useState} from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import {useAllGames, useUpdateGameStatus} from "../hooks/useGameRegistry";
// FIX: Removed unused 'XCircle' from imports
import {CheckCircle, Plus, Power} from "lucide-react";
import type {GameStatus} from "../model/gameRegistry";
import RegisterGameForm from "../components/gameRegistry/RegisterGameForm";
import {ChatbotFloatingButton} from "../components/common/ChatBotFloatingButton.tsx";

export default function AdminDashboardPage() {
    const {data: games, isLoading} = useAllGames();
    const {mutate: updateStatus} = useUpdateGameStatus();
    const [showForm, setShowForm] = useState(false);

    const handleStatusChange = (id: string, currentStatus: GameStatus) => {
        // Logic: If DISABLED -> Approve (ACTIVE). If ACTIVE -> Disable.
        const newStatus = currentStatus === 'ACTIVE' ? 'DISABLED' : 'ACTIVE';

        const action = newStatus === 'ACTIVE' ? "APPROVE" : "DISABLE";

        if (confirm(`Are you sure you want to ${action} this game?`)) {
            updateStatus({id, status: newStatus});
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-transparent">
            <Navbar/>
            <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 pb-12">
                <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center">
                    <span
                        className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                        Platform administration
                    </span>
                </h1>

                <div className="max-w-6xl mx-auto">

                    {/* Header with Register Button */}
                    <div className="flex justify-between items-end mb-8">
                        <button
                            onClick={() => setShowForm(!showForm)}
                            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors"
                        >
                            <Plus size={18}/> Register Internal Game
                        </button>
                    </div>

                    {/* Registration Form Dropdown */}
                    {showForm && (
                        <div className="mb-8 animate-in fade-in slide-in-from-top-4">
                            <RegisterGameForm onSuccess={() => setShowForm(false)}/>
                        </div>
                    )}

                    <div className="glass-effect rounded-2xl border border-white/10 overflow-hidden">
                        <div className="p-6 border-b border-white/10">
                            <h2 className="text-xl font-bold">Game Registry Management</h2>
                        </div>

                        {isLoading ? <div className="p-8 text-center">Loading registry...</div> : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-white/5 text-muted-foreground text-sm uppercase">
                                    <tr>
                                        <th className="px-6 py-4">Game</th>
                                        <th className="px-6 py-4">Developer ID</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Approval</th>
                                    </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                    {games?.map(game => (
                                        <tr key={game.id} className="hover:bg-white/5 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-white">{game.name}</div>
                                                <div className="text-xs text-muted-foreground">{game.genre} •
                                                    €{game.price}</div>
                                            </td>
                                            <td className="px-6 py-4 font-mono text-xs text-muted-foreground">
                                                {game.developerId}
                                            </td>
                                            <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                                                        game.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' :
                                                            game.status === 'DISABLED' ? 'bg-yellow-500/20 text-yellow-400' :
                                                                'bg-red-500/20 text-red-400'
                                                    }`}>
                                                        {game.status === 'DISABLED' ? 'PENDING / DISABLED' : game.status}
                                                    </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                {game.status === 'DISABLED' ? (
                                                    <button
                                                        onClick={() => handleStatusChange(game.id, game.status)}
                                                        className="flex items-center gap-2 px-3 py-1.5 bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-white rounded-lg transition-all text-xs font-bold"
                                                    >
                                                        <CheckCircle size={14}/> APPROVE
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => handleStatusChange(game.id, game.status)}
                                                        className="flex items-center gap-2 px-3 py-1.5 bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-all text-xs font-bold"
                                                    >
                                                        <Power size={14}/> DISABLE
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    );
}