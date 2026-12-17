import { describe, expect, it } from "vite-plus/test"
import { defaultAc, defaultRoles } from "better-auth/plugins/admin/access"

import { ac, roles } from "@/lib/auth-permissions"

describe("admin access control roles", () => {
  it("preserves built-in roles and keeps reseller permissions empty", () => {
    expect(roles.admin.statements).toEqual(defaultRoles.admin.statements)
    expect(roles.user.statements).toEqual(defaultRoles.user.statements)
    expect(roles.reseller.statements).toEqual({ user: [], session: [] })
    expect(roles.reseller.authorize({ user: ["list"] }).success).toBe(false)
    expect(roles.reseller.authorize({ session: ["list"] }).success).toBe(false)
    expect(roles.admin.authorize({ user: ["list"] }).success).toBe(true)
    expect(roles.user.authorize({ user: ["list"] }).success).toBe(false)
    expect(ac.statements).toEqual(defaultAc.statements)
  })
})
