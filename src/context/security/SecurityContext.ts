import {createContext} from "react"
import type {User} from "../../model/security/user.ts"

/**
 * Security context for managing authentication state across the app
 */
export type SecurityContext = {
    /** Whether Keycloak has finished initializing */
    isInitialised: boolean

    /** Returns true if user is authenticated */
    isAuthenticated: () => boolean

    /** Currently logged in user from Keycloak, undefined if not authenticated */
    loggedInUser: User | undefined

    /** Triggers Keycloak login flow */
    login: () => void

    /** The authenticated player's ID, null if not authenticated */
    playerId: string | null

    /** Derived authorization flags */
    isGuest: boolean
    isDeveloper: boolean
    isAdmin: boolean
}

/**
 * React context for accessing authentication state throughout the app
 */
export default createContext<SecurityContext>({
    isInitialised: false,
    isAuthenticated: () => false,
    loggedInUser: undefined,
    login: () => {
    },
    playerId: null,

    // defaults for derived flags
    isGuest: true,
    isDeveloper: false,
    isAdmin: false,
})