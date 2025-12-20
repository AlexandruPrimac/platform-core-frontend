import {type PropsWithChildren, useContext, useEffect} from 'react'
import SecurityContext from "../../context/security/SecurityContext.ts";


export function RouteGuard({children}: PropsWithChildren) {
    const {isInitialised, isAuthenticated, login} = useContext(SecurityContext)

    useEffect(() => {
        if (isInitialised && !isAuthenticated()) {
            login()
        }
    }, [isInitialised, isAuthenticated, login])

    // Wait for Keycloak to initialize before checking authentication
    if (!isInitialised) {
        return <div>Loading...</div>
    }

    if (!isAuthenticated()) {
        return <div>Authenticating...</div>
    }

    return children
}
