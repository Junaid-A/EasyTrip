export type AuthRole = "admin" | "agent" | "customer";

type AuthorizationUser = {
  app_metadata?: Record<string, unknown>;
};

/**
 * Resolve authorization exclusively from server-controlled app metadata.
 * A signed-in user without a privileged role is treated as a customer.
 */
export function getAuthorizationRole(user: AuthorizationUser): AuthRole {
  const role = user.app_metadata?.role;

  if (role === "admin" || role === "agent" || role === "customer") {
    return role;
  }

  return "customer";
}

export function isApprovedAgent(user: AuthorizationUser) {
  return (
    user.app_metadata?.approved === true ||
    user.app_metadata?.agent_approved === true
  );
}

export function mustChangePassword(user: AuthorizationUser) {
  return user.app_metadata?.must_change_password === true;
}

export function isPrivilegedRole(role: AuthRole) {
  return role === "admin" || role === "agent";
}
