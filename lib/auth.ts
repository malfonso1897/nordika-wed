export const adminSessionCookieName = "nordika-admin-session";
export const adminLoginPath = "/ingresar";

const demoAdminUser = process.env.ADMIN_DEMO_USER ?? (process.env.NODE_ENV === "development" ? "admin" : "");
const demoAdminPassword =
  process.env.ADMIN_DEMO_PASSWORD ?? (process.env.NODE_ENV === "development" ? "nordika2026" : "");
const adminSessionValue = process.env.ADMIN_DEMO_SESSION ?? "nordika-demo-session";

export function isValidDemoAdminLogin(username: string, password: string) {
  if (!demoAdminUser || !demoAdminPassword) {
    return false;
  }

  return username === demoAdminUser && password === demoAdminPassword;
}

export function getAdminSessionValue() {
  return adminSessionValue;
}

export function hasConfiguredDemoAdminCredentials() {
  return Boolean(demoAdminUser && demoAdminPassword);
}