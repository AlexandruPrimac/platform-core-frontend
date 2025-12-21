import {useContext} from "react";

// Components
import Navbar from "../components/common/Navbar.tsx";
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx";
import Footer from "../components/common/Footer.tsx";
import GameStatsSection from "../components/stats/GameStatsSection.tsx";
import SecurityContext from "../context/security/SecurityContext.ts";
import StatsHeader from "../components/stats/GameHeader.tsx";


/**
 * Game statistics page for each player
 */
export default function StatsPage() {
    const {playerId} = useContext(SecurityContext)

    return (
        <main className="min-h-screen bg-background">
            <Navbar/>

            <StatsHeader/>
            <div className="max-w-6xl mx-auto px-6 pt-24 pb-12">
                <GameStatsSection playerId={playerId!}/>
            </div>

            <ChatbotFloatingButton/>
            <Footer/>
        </main>
    )
}
