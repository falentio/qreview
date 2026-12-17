import { createAccessControl } from "better-auth/plugins/access"
import { defaultAc, defaultRoles } from "better-auth/plugins/admin/access"

export const ac = createAccessControl(defaultAc.statements)

export const roles = {
  admin: ac.newRole(defaultRoles.admin.statements),
  user: ac.newRole(defaultRoles.user.statements),
  reseller: ac.newRole({ user: [], session: [] }),
}
