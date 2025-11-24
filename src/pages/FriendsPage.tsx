import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import AddFriendForm from "../components/friends/AddFriendForm.tsx";
import PlayerSearch from "../components/friends/PlayerSearch.tsx";
import RequestList from "../components/friends/RequestList.tsx";
import FriendList from "../components/friends/FriendList.tsx";
import SentRequestList from "../components/friends/SentRequestList.tsx"; // NEW IMPORT

export default function FriendsPage() {
    return (
        <div className="min-h-screen flex flex-col bg-transparent">
            <Navbar/>
            <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 pb-12">
                <div className="max-w-6xl mx-auto space-y-8"> {/* Increased max-width */}
                    <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent mb-2">
                            Social Hub
                        </h1>
                        <p className="text-muted-foreground">
                            Connect with other players, manage requests, and build your squad.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-12 gap-8">
                        {/* Left Column: Find Friends (5 cols) */}
                        <div className="md:col-span-5 space-y-6">
                            <PlayerSearch />
                            <AddFriendForm/>
                        </div>

                        {/* Right Column: Management (7 cols) */}
                        <div className="md:col-span-7 space-y-8">
                            <RequestList/>
                            <SentRequestList/> {/* NEW COMPONENT */}
                        </div>
                    </div>

                    <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                    <FriendList/>
                </div>
            </main>
            <Footer/>
        </div>
    );
}