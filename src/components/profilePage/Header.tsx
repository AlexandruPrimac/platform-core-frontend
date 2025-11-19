import {useScrollAnimation} from "../../hooks/useScrollAnimation.tsx";

export default function Header() {
    const {ref, isVisible} = useScrollAnimation();

    return (
        <div
            ref={ref}
            className={`text-center mb-16 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
            <h1 className="text-4xl sm:text-5xl font-bold text-balance mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Choose Your Path
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Welcome to BanditGames! Tell us how you'd like to experience the platform.
            </p>
        </div>
    );
}
