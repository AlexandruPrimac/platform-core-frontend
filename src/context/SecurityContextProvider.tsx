import {type PropsWithChildren, useEffect, useRef, useState} from "react";
import SecurityContext from "./SecurityContext";
import {isExpired} from "react-jwt";
import type {User} from "../model/user";
import Keycloak from "keycloak-js";

// Create Keycloak instance from environment
const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
};

// eslint-disable-next-line react-refresh/only-export-components
export const keycloak = new Keycloak(keycloakConfig); // works now

export default function SecurityContextProvider({children}: PropsWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<User | undefined>(undefined);
    const [isInitialised, setIsInitialised] = useState(false);
    const didInit = useRef(false);

    useEffect(() => {
        if (didInit.current) return;
        didInit.current = true;

        // Initialize Keycloak session
        keycloak.init({onLoad: "check-sso"});

        keycloak.onReady = () => setIsInitialised(true);

        // eslint-disable-next-line react-hooks/immutability
        keycloak.onAuthSuccess = updateUserFromToken;
        keycloak.onAuthLogout = () => setLoggedInUser(undefined);
        keycloak.onAuthError = () => setLoggedInUser(undefined);

        keycloak.onTokenExpired = async () => {
            try {
                await keycloak.updateToken(-1);
                updateUserFromToken();
            } catch (err) {
                console.warn("⚠️ Failed to refresh token:", err);
            }
        };
    }, []);

    // --- Keycloak Helpers ---
    function login() {
        keycloak.login({redirectUri: `${window.location.origin}/profile`});
    }


    function isAuthenticated() {
        return keycloak.token ? !isExpired(keycloak.token) : false;
    }

    function updateUserFromToken() {
        if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return;

        const name = keycloak.idTokenParsed.given_name || keycloak.idTokenParsed.preferred_username;
        const email = keycloak.idTokenParsed.email; // <-- Add this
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
