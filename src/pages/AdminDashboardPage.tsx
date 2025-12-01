import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import {useAllGames, useUpdateGameStatus} from "../hooks/useGameRegistry";
import {Shield, Power, Settings} from "lucide-react";
import type {GameStatus} from "../model/gameRegistry";

export default function AdminDashboardPage() {
    const {data: games, isLoading} = useAllGames();
    const {mutate: updateStatus} = useUpdateGameStatus();

    const handleStatusChange = (id: string, currentStatus: GameStatus) => {
        const newStatus = currentStatus === 'ACTIVE' ? 'DISABLED' : 'ACTIVE';
        if(confirm(`Are you sure you want to change status to ${newStatus}?`)) {
            updateStatus({id, status: newStatus});
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-transparent">
            <Navbar/>
            <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 pb-12">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
                        <Shield className="text-red-500"/> Platform Administration
                    </h1>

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
                                        <th className="px-6 py-4">Channels</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Actions</th>
                                    </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                    {games?.map(game => (
                                        <tr key={game.id} className="hover:bg-white/5 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-white">{game.name}</div>
                                                <div className="text-xs text-muted-foreground">{game.genre} • €{game.price}</div>
                                            </td>
                                            <td className="px-6 py-4 font-mono text-xs text-muted-foreground">
                                                {game.developerId}
                                            </td>
                                            <td className="px-6 py-4 font-mono text-xs text-muted-foreground">
                                                <div>In: {game.inboundChannel}</div>
                                                <div>Out: {game.outboundChannel}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                                                        game.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' :
                                                            game.status === 'DISABLED' ? 'bg-red-500/20 text-red-400' :
                                                                'bg-yellow-500/20 text-yellow-400'
                                                    }`}>
                                                        {game.status}
                                                    </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleStatusChange(game.id, game.status)}
                                                        className={`p-2 rounded-lg transition-colors ${
                                                            game.status === 'ACTIVE'
                                                                ? 'bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white'
                                                                : 'bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-white'
                                                        }`}
                                                        title={game.status === 'ACTIVE' ? "Disable Game" : "Enable Game"}
                                                    >
                                                        <Power size={18}/>
                                                    </button>
                                                    <button className="p-2 bg-white/5 rounded-lg text-muted-foreground hover:text-white hover:bg-white/10" title="Settings">
                                                        <Settings size={18}/>
                                                    </button>
                                                </div>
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
            <Footer/>
        </div>
    );
}