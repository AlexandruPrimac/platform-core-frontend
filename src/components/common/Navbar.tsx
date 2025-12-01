import {ChevronDown, Code2, LogIn, LogOut, Shield, ShoppingCart, User, Users, Zap} from 'lucide-react'
import {Link} from 'react-router-dom'
import {useContext, useEffect, useRef, useState} from "react"
import SecurityContext from "../../context/SecurityContext.ts"
import {keycloak} from "../../context/SecurityContextProvider.tsx"
import {useBasketContext} from "../../context/BasketContext.tsx"
import {useBasket} from "../../hooks/useStore.ts"
import {usePlayer} from "../../hooks/usePlayer.ts"

export default function Navbar() {
    const {isAuthenticated, login, playerId} = useContext(SecurityContext)
    const {basketId} = useBasketContext()
    const {data: basket} = useBasket(basketId || '')
    const {data: player} = usePlayer(playerId || '')
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    function handleLogout() {
        keycloak.logout({redirectUri: window.location.origin})
    }

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    // Calculate total items in basket
    const itemCount = basket?.items?.length || 0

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

                    {/* Right side: Basket + User Menu */}
                    <div className="flex items-center gap-4">
                        {/* Basket Icon - Only show when authenticated */}
                        {isAuthenticated() && (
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
                        )}

                        {/* User Menu */}
                        {isAuthenticated() ? (
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                                >
                                    {player?.avatarUrl ? (
                                        <img
                                            src={player.avatarUrl}
                                            alt={player.name}
                                            className="h-9 w-9 rounded-full border-2 border-primary/50 hover:border-primary transition-colors object-cover"
                                        />
                                    ) : (
                                        <div
                                            className="h-9 w-9 rounded-full bg-primary/20 border-2 border-primary/50 hover:border-primary transition-colors flex items-center justify-center">
                                            <User className="h-5 w-5 text-primary"/>
                                        </div>
                                    )}
                                    <ChevronDown
                                        className={`h-4 w-4 text-foreground/70 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}/>
                                </button>

                                {/* Dropdown Menu */}
                                {isDropdownOpen && (
                                    <div
                                        className="absolute right-0 mt-2 w-56 bg-background/95 backdrop-blur-lg border border-border rounded-lg shadow-xl py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                        {/* User Info */}
                                        {player && (
                                            <div className="px-4 py-3 border-b border-border">
                                                <p className="text-sm font-semibold text-foreground">{player.name} #{player.discriminator}</p>
                                                <p className="text-xs text-foreground/60 truncate">{player.email}</p>
                                            </div>
                                        )}

                                        {/* Menu Items */}
                                        <Link
                                            to="/profile"
                                            onClick={() => setIsDropdownOpen(false)}
                                            className="flex items-center gap-3 px-4 py-2 text-sm text-foreground/70 hover:text-primary hover:bg-primary/5 transition-colors"
                                        >
                                            <User className="h-4 w-4"/>
                                            Profile
                                        </Link>

                                        {/* Developer Link (Only if role present) */}
                                        {player?.role === "developer" && (
                                            <Link
                                                to="/developer"
                                                onClick={() => setIsDropdownOpen(false)}
                                                className="flex items-center gap-3 px-4 py-2 text-sm text-foreground/70 hover:text-secondary hover:bg-secondary/10 transition-colors"
                                            >
                                                <Code2 className="h-4 w-4"/>
                                                Developer Portal
                                            </Link>
                                        )}

                                        {/* Admin Link (Only if role present) */}
                                        {/* Note: Since 'role' is a single string in your current frontend model, this checks for admin-specific logic if needed later */}
                                        {/* If you use multiple roles array, change condition to: player?.roles?.includes("admin") */}
                                        {player?.role === "admin" && (
                                            <Link
                                                to="/admin"
                                                onClick={() => setIsDropdownOpen(false)}
                                                className="flex items-center gap-3 px-4 py-2 text-sm text-foreground/70 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                                            >
                                                <Shield className="h-4 w-4"/>
                                                Admin Console
                                            </Link>
                                        )}

                                        <div className="border-t border-border my-2"></div>

                                        <button
                                            onClick={() => {
                                                setIsDropdownOpen(false)
                                                handleLogout()
                                            }}
                                            className="flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-500/10 transition-colors w-full"
                                        >
                                            <LogOut className="h-4 w-4"/>
                                            Log Out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button
                                onClick={login}
                                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors"
                            >
                                <LogIn className="h-4 w-4"/>
                                Log In
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}