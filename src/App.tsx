import { useLocation, Navigate, Outlet } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Layout } from "./components/Layout";
import { ROLE_MAP } from "./data/roles";
import { NAV_ITEMS, routeToNavId } from "./data/nav";

const ALWAYS_ALLOWED = ["/profile"];

/** Top-level providers that wrap both the login page and the app shell. */
export function RootProviders() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Outlet />
      </AuthProvider>
    </ThemeProvider>
  );
}

/** Redirects "/" to the signed-in role's home (or login). */
export function HomeRedirect() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <LoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={ROLE_MAP[user.role].home} replace />;
}

function LoadingScreen() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-brand-600" />
    </div>
  );
}

/** Authenticated shell with role gating + sidebar layout. */
export function AppShell() {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <LoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;

  const home = ROLE_MAP[user.role].home;
  const path = location.pathname;

  const navItem = NAV_ITEMS.find((i) => path === i.route || path.startsWith(i.route + "/"));
  if (navItem && !navItem.roles.includes(user.role)) {
    return <Navigate to={home} replace />;
  }
  if (!navItem && !ALWAYS_ALLOWED.some((r) => path === r || path.startsWith(r + "/"))) {
    return <Navigate to={home} replace />;
  }

  return (
    <Layout activeId={routeToNavId(path)}>
      <Outlet />
    </Layout>
  );
}
