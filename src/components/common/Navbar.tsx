import {LogIn, LogOut, Zap, Users} from 'lucide-react'
import {Link} from 'react-router-dom'
import {HashLink} from 'react-router-hash-link'
import {useContext} from "react";
import SecurityContext from "../../context/SecurityContext.ts";
import {keycloak} from "../../context/SecurityContextProvider.tsx";

export default function Navbar() {

    const {isAuthenticated, login} = useContext(SecurityContext);

    function handleLogout() {
        keycloak.logout({redirectUri: window.location.origin});
    }

    // Smooth scroll function for hash links
    const scrollWithOffset = (el: HTMLElement) => {
        const yCoordinate = el.getBoundingClientRect().top + window.pageYOffset
        const yOffset = -80 // Offset for fixed navbar
        window.scrollTo({top: yCoordinate + yOffset, behavior: 'smooth'})
    }

    return (
        <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border glass-effect">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/">
                        <div className="flex items-center gap-2 group cursor-pointer">
                            <div className="relative">
                                <div
                                    className="absolute inset-0 bg-primary rounded-lg blur-lg group-hover:blur-xl transition-all opacity-75 group-hover:opacity-100"></div>
                                <div className="relative bg-primary text-primary-foreground p-2 rounded-lg">
                                    <Zap size={24}/>
                                </div>
                            </div>
                            <span
                                className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            BanditGames
                        </span>
                        </div>
                    </Link>

                    {/* Nav Links */}
                    <div className="hidden md:flex gap-8">
                        <HashLink
                            smooth
                            to="/#games"
                            scroll={scrollWithOffset}
                            className="text-foreground/70 hover:text-primary transition-colors"
                        >
                            Games
                        </HashLink>
                        <HashLink
                            smooth
                            to="/#features"
                            scroll={scrollWithOffset}
                            className="text-foreground/70 hover:text-primary transition-colors"
                        >
                            Store
                        </HashLink>
                        <Link
                            to="/library"
                            className="text-foreground/70 hover:text-primary transition-colors"
                        >
                            Library
                        </Link>
                        <Link
                            to="/friends"
                            className="text-foreground/70 hover:text-primary transition-colors flex items-center gap-2"
                        >
                            <Users size={18} />
                            Social
                        </Link>
                        <Link
                            to="/about"
                            className="text-foreground/70 hover:text-primary transition-colors"
                        >
                            About
                        </Link>
                    </div>

                    {/* Auth Button */}
                    {!isAuthenticated() ? (
                        <button
                            onClick={login}
                            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors"
                        >
                            <LogIn className="h-4 w-4"/>
                            Log In
                        </button>
                    ) : (
                        <button
                            onClick={handleLogout}
                            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors"
                        >
                            <LogOut className="h-4 w-4"/>
                            Log Out
                        </button>
                    )}
                </div>
            </div>
        </nav>
    )
}