import {useMutation} from "@tanstack/react-query";
import {securityService} from "../../services/security/securityService.ts";
import type {SelectRoleRequest, UserRole} from "../../model/security/security.ts";

export const useSelectRole = () => {
    return useMutation({
        mutationFn: async (role: UserRole) => {
            const payload: SelectRoleRequest = {role};
            await securityService.selectRole(payload);
        },
    });
};
