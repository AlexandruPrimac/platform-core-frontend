import {type PropsWithChildren, useEffect, useRef, useState} from "react";
import SecurityContext from "./SecurityContext";
import {isExpired} from "react-jwt";
import type {User} from "../model/user";
import Keycloak from "keycloak-js";

// Ensure environment variables are loaded correctly
const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL || "http://localhost:8180",
    realm: import.meta.env.VITE_KC_REALM || "platform-core",
    clientId: import.meta.env.VITE_KC_CLIENT_ID || "backend-client",
};

// eslint-disable-next-line react-refresh/only-export-components
export const keycloak = new Keycloak(keycloakConfig);

export default function SecurityContextProvider({children}: PropsWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<User | undefined>(undefined);
    const [isInitialised, setIsInitialised] = useState(false);
    const didInit = useRef(false);

    useEffect(() => {
        if (didInit.current) return;
        didInit.current = true;

        // Initialize Keycloak session
        keycloak.init({
            onLoad: "check-sso",
            checkLoginIframe: false, // <--- CRITICAL FIX FOR TIMEOUT ERROR
            enableLogging: true
        }).then((authenticated) => {
            console.log("Keycloak initialized, authenticated:", authenticated);
            setIsInitialised(true);
            if (authenticated) {
                updateUserFromToken();
            }
        }).catch((err) => {
            console.error("Keycloak init failed", err);
            setIsInitialised(true); // Allow app to load even if auth fails
        });

        keycloak.onAuthSuccess = updateUserFromToken;
        keycloak.onAuthLogout = () => setLoggedInUser(undefined);
        keycloak.onAuthError = () => setLoggedInUser(undefined);

        keycloak.onTokenExpired = async () => {
            try {
                await keycloak.updateToken(30);
                updateUserFromToken();
            } catch (err) {
                console.warn("⚠️ Failed to refresh token:", err);
            }
        };
    }, []);

    function login() {
        keycloak.login({redirectUri: `${window.location.origin}/profile`});
    }

    function isAuthenticated() {
        return !!keycloak.token && !isExpired(keycloak.token);
    }

    function updateUserFromToken() {
        if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return;

        const name = keycloak.idTokenParsed.given_name || keycloak.idTokenParsed.preferred_username;
        const email = keycloak.idTokenParsed.email;
        const roles = keycloak.tokenParsed.realm_access?.roles ?? [];

        setLoggedInUser({name, email, roles});
    }

    return (
        <SecurityContext.Provider
            value={{
                isInitialised,
                isAuthenticated,
                loggedInUser,
                login,
            }}
        >
            {children}
        </SecurityContext.Provider>
    );
}