import {useState} from "react"

import Navbar from "../components/common/Navbar"
import Footer from "../components/common/Footer"
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx"

import RegisterGameForm from "../components/gameRegistry/RegisterGameForm"

import {useAllGames, useUpdateGameStatus} from "../hooks/games/useGameRegistry.ts"
import type {GameStatus} from "../model/games/gameRegistry.ts"

import AdminHeader from "../components/adminDashboard/AdminHeader"
import RegisterInternalGameToggle from "../components/adminDashboard/RegisterInternalGameToggle"
import AdminGamesTable from "../components/adminDashboard/AdminGamesTable"

export default function AdminDashboardPage() {
    // Toggle internal game registration form
    const [showForm, setShowForm] = useState(false)

    // Fetch all registered games
    const {data: games, isLoading} = useAllGames()

    // Mutation for updating game status
    const {mutate: updateStatus} = useUpdateGameStatus()

    /**
     * Toggle game approval / disable state
     */
    const handleStatusChange = (id: string, currentStatus: GameStatus) => {
        const newStatus =
            currentStatus === "ACTIVE" ? "DISABLED" : "ACTIVE"

        const action =
            newStatus === "ACTIVE" ? "APPROVE" : "DISABLE"

        if (confirm(`Are you sure you want to ${action} this game?`)) {
            updateStatus({id, status: newStatus})
        }
    }

    return (
        <div className="min-h-screen flex flex-col bg-transparent">
            <Navbar/>

            <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 pb-12">
                <AdminHeader/>

                <div className="max-w-6xl mx-auto">
                    <RegisterInternalGameToggle
                        isOpen={showForm}
                        onToggle={() => setShowForm((prev) => !prev)}
                    />

                    {showForm && (
                        <div className="mb-8 animate-in fade-in slide-in-from-top-4">
                            <RegisterGameForm
                                onSuccess={() => setShowForm(false)}
                            />
                        </div>
                    )}

                    <AdminGamesTable
                        games={games}
                        isLoading={isLoading}
                        onStatusChange={handleStatusChange}
                    />
                </div>
            </main>

            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    )
}
