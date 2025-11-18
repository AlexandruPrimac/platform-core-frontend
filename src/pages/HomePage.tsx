import CallToAction from "../components/homePage/CTA.tsx";
import KeyFeatures from "../components/homePage/KeyFeatures.tsx";
import GameShowcase from "../components/homePage/GameShowcase.tsx";
import GameSearch from "../components/homePage/GameSearch.tsx";
import {useState} from "react";
import Hero from "../components/homePage/Hero.tsx";
import Footer from "../components/common/Footer.tsx";
import Navbar from "../components/common/Navbar.tsx";

export default function HomePage() {
    const [searchQuery, setSearchQuery] = useState('')

    return (
        <main className="min-h-screen bg-background">
            <Navbar/>
            <Hero/>
            <GameSearch searchQuery={searchQuery} setSearchQuery={setSearchQuery}/>
            <GameShowcase searchQuery={searchQuery}/>
            <KeyFeatures/>
            <CallToAction/>
            <Footer/>
        </main>
    )
}