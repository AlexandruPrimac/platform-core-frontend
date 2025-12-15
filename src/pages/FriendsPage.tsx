import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import AddFriendForm from "../components/friendsPage/AddFriendForm.tsx";
import PlayerSearch from "../components/friendsPage/PlayerSearch.tsx";
import RequestList from "../components/friendsPage/RequestList.tsx";
import FriendList from "../components/friendsPage/FriendList.tsx";
import SentRequestList from "../components/friendsPage/SentRequestList.tsx";
import {ChatbotFloatingButton} from "../components/common/ChatBotFloatingButton.tsx";

export default function FriendsPage() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 pb-12">
                <div className="max-w-6xl mx-auto space-y-8">
                    <div>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center">
                            <span
                                className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                                Social Hub
                            </span>
                        </h1>
                        <p className="text-muted-foreground text-center">
                            Connect with other players, manage requests, and build your squad.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-12 gap-8">
                        {/* Left Column: Find Friends (5 cols) */}
                        <div className="md:col-span-5 space-y-6">
                            <PlayerSearch/>
                            <AddFriendForm/>
                        </div>

                        {/* Right Column: Management (7 cols) */}
                        <div className="md:col-span-7 space-y-8">
                            <RequestList/>
                            <SentRequestList/>
                        </div>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"/>

                    <FriendList/>
                </div>
            </main>

            <ChatbotFloatingButton/>
            <Footer/>
        </div>
    );
}