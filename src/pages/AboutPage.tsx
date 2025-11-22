import Navbar from "../components/common/Navbar.tsx";
import KeyFeatures from "../components/aboutPage/KeyFeatures.tsx";
import CallToAction from "../components/aboutPage/CTA.tsx";
import Footer from "../components/common/Footer.tsx";

export default function AboutPage() {
    return (
        <main className="bg-transparent">
            <Navbar/>
            <KeyFeatures/>
            <CallToAction/>
            <Footer/>
        </main>
    )
}