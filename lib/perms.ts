export const PERMS: Record<string, string[]> = {
  superadmin: ["*"], admin: ["*"],
  manager: ["leads", "products", "analytics", "content"],
  sales: ["leads"], content: ["products", "content"], support: ["leads"],
};
