import {useState} from 'react';
import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import LobbyCard from "../components/lobbyPage/LobbyCard.tsx";

export default function LobbyPage() {
    const [isSearching, setIsSearching] = useState(false);
    const [playerFound, setPlayerFound] = useState(false);

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>
            <main className="pt-24 pb-20 px-4">
                <div className="max-w-2xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                            Game Lobby
                        </h1>
                        <p className="text-foreground/60 text-lg">
                            Find or invite an opponent and start playing
                        </p>
                    </div>

                    {/* Lobby Card */}
                    <LobbyCard
                        isSearching={isSearching}
                        setIsSearching={setIsSearching}
                        playerFound={playerFound}
                        setPlayerFound={setPlayerFound}
                    />
                </div>
            </main>
            <Footer/>
        </div>
    );
}
