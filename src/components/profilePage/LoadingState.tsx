import Navbar from "../common/Navbar";
import Footer from "../common/Footer";

interface LoadingStateProps {
    message?: string;
}

export default function LoadingState({message = "Loading profile..."}: LoadingStateProps) {
    return (
        <div>
            <Navbar/>
            <main className="bg-transparent min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div
                        className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mx-auto mb-4"></div>
                    <p className="text-muted-foreground">{message}</p>
                </div>
            </main>
            <Footer/>
        </div>
    );
}