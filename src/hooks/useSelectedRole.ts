import {useMutation} from "@tanstack/react-query";
import {securityService} from "../services/securityService";
import type {SelectRoleRequest, UserRole} from "../model/security";

export const useSelectRole = () => {
    return useMutation({
        mutationFn: async (role: UserRole) => {
            const payload: SelectRoleRequest = {role};
            await securityService.selectRole(payload);
        },
    });
};
