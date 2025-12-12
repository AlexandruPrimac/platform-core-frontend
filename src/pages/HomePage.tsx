import Hero from "../components/homePage/Hero.tsx";
import Footer from "../components/common/Footer.tsx";
import Navbar from "../components/common/Navbar.tsx";
import CallToAction from "../components/aboutPage/CTA.tsx";
import {ChatbotFloatingButton} from "../components/common/ChatBotFloatingButton.tsx";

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