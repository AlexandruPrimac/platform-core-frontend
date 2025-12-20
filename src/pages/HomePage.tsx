import Hero from "../components/home/Hero.tsx";
import Footer from "../components/common/Footer.tsx";
import Navbar from "../components/common/Navbar.tsx";
import CallToAction from "../components/about/CTA.tsx";
import {ChatbotFloatingButton} from "../components/common/chatBot/ChatBotFloatingButton.tsx";

export default function HomePage() {
    // const [searchQuery, setSearchQuery] = useState('')

    return (
        <main className="min-h-screen bg-background">
            <Navbar/>
            <Hero/>
            <CallToAction/>
            <ChatbotFloatingButton/>
            <Footer/>
        </main>
    )
}