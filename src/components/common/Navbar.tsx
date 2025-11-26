import {LogIn, LogOut, ShoppingCart, Zap} from 'lucide-react'
import {Link} from 'react-router-dom'
import {HashLink} from 'react-router-hash-link'
import {useContext} from "react";
import SecurityContext from "../../context/SecurityContext.ts";
import {keycloak} from "../../context/SecurityContextProvider.tsx";
import {useBasketContext} from "../../context/BasketContext.tsx";
import {useBasket} from "../../hooks/storeHooks.ts";

export default function Navbar() {

    const {isAuthenticated, login} = useContext(SecurityContext);
    const {basketId} = useBasketContext();
    const {data: basket} = useBasket(basketId || '');

    function handleLogout() {
        keycloak.logout({redirectUri: window.location.origin});
    }

    // Smooth scroll function for hash links
    const scrollWithOffset = (el: HTMLElement) => {
        const yCoordinate = el.getBoundingClientRect().top + window.pageYOffset
        const yOffset = -80 // Offset for fixed navbar
        window.scrollTo({top: yCoordinate + yOffset, behavior: 'smooth'})
    }

    // Calculate total items in basket
    const itemCount = basket?.items?.length || 0;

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
                        <Link
                            to="/store"
                            className="text-foreground/70 hover:text-primary transition-colors"
                        >
                            Store
                        </Link>
                        <Link
                            to="/library"
                            className="text-foreground/70 hover:text-primary transition-colors"
                        >
                            Library
                        </Link>
                        <Link
                            to="/about"
                            className="text-foreground/70 hover:text-primary transition-colors"
                        >
                            About
                        </Link>
                    </div>

                    {/* Right side: Basket + Auth */}
                    <div className="flex items-center gap-4">
                        {/* Basket Icon */}
                        <Link
                            to="/basket"
                            className="relative text-foreground/70 hover:text-primary transition-colors"
                        >
                            <ShoppingCart className="h-6 w-6"/>
                            {itemCount > 0 && (
                                <span
                                    className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {itemCount}
                                </span>
                            )}
                        </Link>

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
            </div>
        </nav>
    )
}