import {api} from "../api.ts";
import type {SelectRoleRequest} from "../../model/security/security.ts";

/**
 * Select initial user role (player or developer).
 * Backend assigns Keycloak role.
 */
export const securityService = {
    selectRole: async (request: SelectRoleRequest): Promise<void> => {
        await api.post("/api/me/role", request);
    },
};
