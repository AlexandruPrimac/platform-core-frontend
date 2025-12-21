import {useState} from "react"

import Navbar from "../components/common/Navbar"
import Footer from "../components/common/Footer"
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx"
import RegisterGameForm from "../components/gameRegistry/RegisterGameForm"
import {useMyGames} from "../hooks/games/useGameRegistry.ts"
import DeveloperHeader from "../components/developerDashboard/DeveloperHeader"
import RegisterGameToggle from "../components/developerDashboard/RegisterGameToggle"
import RegisteredGamesList from "../components/developerDashboard/RegisteredGamesList"

export default function DeveloperDashboardPage() {
    // Toggle register game form
    const [showForm, setShowForm] = useState(false)

    // Fetch developer's games
    const {data: games, isLoading} = useMyGames()

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 pb-12">
                <DeveloperHeader/>

                <div className="max-w-5xl mx-auto">
                    <RegisterGameToggle
                        isOpen={showForm}
                        onToggle={() => setShowForm((prev) => !prev)}
                    />

                    {showForm && (
                        <div className="mb-12 animate-in fade-in slide-in-from-top-4">
                            <RegisterGameForm
                                onSuccess={() => setShowForm(false)}
                            />
                        </div>
                    )}

                    <RegisteredGamesList
                        games={games}
                        isLoading={isLoading}
                    />
                </div>
            </main>

            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    )
}
