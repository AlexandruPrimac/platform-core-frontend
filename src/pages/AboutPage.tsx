import Navbar from "../components/common/Navbar.tsx";
import KeyFeatures from "../components/aboutPage/KeyFeatures.tsx";
import CallToAction from "../components/aboutPage/CTA.tsx";
import Footer from "../components/common/Footer.tsx";
import {ChatbotFloatingButton} from "../components/common/ChatBotFloatingButton.tsx";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar/>
            <KeyFeatures/>
            <CallToAction/>
            <ChatbotFloatingButton/>
            <Footer/>
        </main>
    )
}