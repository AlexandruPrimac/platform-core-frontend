import {type PropsWithChildren, useEffect, useRef, useState} from "react"
import SecurityContext from "./SecurityContext"
import {isExpired} from "react-jwt"
import type {User} from "../model/user"
import Keycloak from "keycloak-js"

// Create Keycloak instance from environment
const keycloakConfig = {
    // url: import.meta.env.VITE_KC_URL,
    // realm: import.meta.env.VITE_KC_REALM,
    // clientId: import.meta.env.VITE_KC_CLIENT_ID,
    url: import.meta.env.VITE_KEYCLOAK_URL,
    realm: import.meta.env.VITE_KEYCLOAK_REALM,
    clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
}

// eslint-disable-next-line react-refresh/only-export-components
export const keycloak = new Keycloak(keycloakConfig)

export default function SecurityContextProvider({children}: PropsWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<User | undefined>(undefined)
    const [playerId, setPlayerId] = useState<string | null>(null)
    const [isInitialised, setIsInitialised] = useState(false)
    const didInit = useRef(false)

    useEffect(() => {
        if (didInit.current) return
        didInit.current = true

        // Initialize Keycloak session
        keycloak.init({onLoad: "check-sso"})

        keycloak.onReady = () => setIsInitialised(true)

        // eslint-disable-next-line react-hooks/immutability
        keycloak.onAuthSuccess = updateUserFromToken
        keycloak.onAuthLogout = () => {
            setLoggedInUser(undefined)
            setPlayerId(null)
        }
        keycloak.onAuthError = () => {
            setLoggedInUser(undefined)
            setPlayerId(null)
        }

        keycloak.onTokenExpired = async () => {
            try {
                await keycloak.updateToken(-1)
                updateUserFromToken()
            } catch (err) {
                console.warn("⚠️ Failed to refresh token:", err)
            }
        }
    }, [])

    // --- Keycloak Helpers ---
    function login() {
        keycloak.login({redirectUri: `${window.location.origin}/profile`})
    }

    function isAuthenticated() {
        return keycloak.token ? !isExpired(keycloak.token) : false
    }

    function updateUserFromToken() {
        if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return

        const name = keycloak.idTokenParsed.given_name || keycloak.idTokenParsed.preferred_username
        const email = keycloak.idTokenParsed.email
        const roles = keycloak.tokenParsed.realm_access?.roles ?? []

        setLoggedInUser({name, email, roles})

        // Extract player ID from token
        // Option 1: Use 'sub' (subject) claim - most common for user ID
        const userId = keycloak.tokenParsed.sub
        setPlayerId(userId || null)

        // Option 2: If you have a custom 'playerId' claim in your token
        // const customPlayerId = keycloak.tokenParsed.playerId
        // setPlayerId(customPlayerId || null)

        // Option 3: If player ID matches the email
        // setPlayerId(email || null)
    }

    return (
        <SecurityContext.Provider
            value={{
                isInitialised,
                isAuthenticated,
                loggedInUser,
                login,
                playerId,
            }}
        >
            {children}
        </SecurityContext.Provider>
    )
}