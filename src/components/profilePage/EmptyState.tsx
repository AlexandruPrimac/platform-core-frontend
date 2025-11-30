import Navbar from "../common/Navbar";
import Footer from "../common/Footer";

interface EmptyStateProps {
    message?: string;
}

export default function EmptyState({message = "No profile data found"}: EmptyStateProps) {
    return (
        <div>
            <Navbar/>
            <main className="bg-transparent min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-muted-foreground">{message}</p>
                </div>
            </main>
            <Footer/>
        </div>
    );
}