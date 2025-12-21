import {type PropsWithChildren, useEffect, useRef, useState} from "react"
import SecurityContext from "./SecurityContext.ts"
import {isExpired} from "react-jwt"
import type {User} from "../../model/security/user.ts"
import Keycloak from "keycloak-js"

// Create Keycloak instance from environment
const keycloakConfig = {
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

        keycloak.init({onLoad: "check-sso"})
        keycloak.onReady = () => setIsInitialised(true)

        // eslint-disable-next-line react-hooks/immutability
        keycloak.onAuthSuccess = updateUserFromToken
        // eslint-disable-next-line react-hooks/immutability
        keycloak.onAuthLogout = clearUser
        keycloak.onAuthError = clearUser

        keycloak.onTokenExpired = async () => {
            try {
                await keycloak.updateToken(-1)
                updateUserFromToken()
            } catch (err) {
                console.warn("Failed to refresh token:", err)
                clearUser()
            }
        }
    }, [])


    // Helpers
    function login() {
        keycloak.login({redirectUri: `${window.location.origin}/profile`})
    }

    function isAuthenticated() {
        return keycloak.token ? !isExpired(keycloak.token) : false
    }

    function clearUser() {
        setLoggedInUser(undefined)
        setPlayerId(null)
    }

    function updateUserFromToken() {
        if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return

        const name =
            keycloak.idTokenParsed.given_name ??
            keycloak.idTokenParsed.preferred_username

        const email = keycloak.idTokenParsed.email
        const roles = keycloak.tokenParsed.realm_access?.roles ?? []

        setLoggedInUser({name, email, roles})

        const userId = keycloak.tokenParsed.sub
        setPlayerId(userId || null)
    }


    const authenticated = isAuthenticated()
    const roles = loggedInUser?.roles ?? []

    const isGuest = !authenticated
    const isDeveloper = roles.includes("developer")
    const isAdmin = roles.includes("admin")

    return (
        <SecurityContext.Provider
            value={{
                isInitialised,
                isAuthenticated,
                loggedInUser,
                login,
                playerId,
                isGuest,
                isDeveloper,
                isAdmin,
            }}
        >
            {children}
        </SecurityContext.Provider>
    )
}
