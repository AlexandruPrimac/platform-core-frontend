export type UserRole = "player" | "developer";

export interface SelectRoleRequest {
    role: UserRole;
}
