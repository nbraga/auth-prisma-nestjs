import { SetMetadata } from "@nestjs/common";

export type UserRoles = "PURCHASER" | "PROVIDER" | "ADMIN" | "SUPER_ADMIN";

export const ROLES_KEY = "roles";

export const Roles = (...roles: UserRoles[]) => SetMetadata(ROLES_KEY, roles);
