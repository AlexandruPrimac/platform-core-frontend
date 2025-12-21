/**
 * Roles assigned to a user by the authentication / backend system
 */
export type UserRole = "player" | "developer" | "admin"

/**
 * Role currently active in the profile page context
 * Includes a fallback state for users who haven't selected a role yet
 */
export type ProfileRole = UserRole | "no_role"

/**
 * Roles that can be selected manually by the user on the profile page
 * (Admins are assigned automatically and cannot be self-selected)
 */
export type SelectableRole = "player" | "developer"
