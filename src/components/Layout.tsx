import { useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronsLeft, ChevronsRight, LogOut, Moon, Sun, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { ROLE_MAP } from "../data/roles";
import { GROUP_LABELS, navForRole, type NavGroup } from "../data/nav";
import { ChatbotWidget } from "./ChatbotWidget";

interface LayoutProps {
  children: ReactNode;
  activeId: string;
}

export function Layout({ children, activeId }: LayoutProps) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);

  if (!user) return null;
  const roleDef = ROLE_MAP[user.role];
  const items = navForRole(user.role);

  const groups: NavGroup[] = ["use", "intelligence", "knowledge"];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-dvh bg-gray-50 dark:bg-gray-900">
      <div className="flex h-dvh max-h-dvh overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`flex min-h-0 shrink-0 flex-col bg-gradient-to-b from-brand-900 to-slate-950 text-white transition-[width] duration-200 ease-in-out ${
            open ? "w-64" : "w-[64px]"
          }`}
        >
          {/* Brand header */}
          <div
            className={`flex items-center border-b border-white/10 ${
              open ? "justify-between p-4" : "justify-center p-3"
            }`}
          >
            {open ? (
              <>
                <div className="flex min-w-0 items-center gap-2">
                  <img src="/logo.svg" alt="logo" className="h-8 w-8 rounded-lg" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold leading-tight">Knowledge Intelligence</p>
                    <p className="text-[10px] text-brand-200/60">Asset &amp; Operations Brain</p>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 text-brand-200 transition-colors hover:bg-white/10 hover:text-white"
                  title="Collapse"
                >
                  <ChevronsLeft className="h-4 w-4" />
                </button>
              </>
            ) : (
              <button
                onClick={() => setOpen(true)}
                className="rounded-lg p-1.5 text-brand-200 transition-colors hover:bg-white/10 hover:text-white"
                title="Expand"
              >
                <ChevronsRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Role chip */}
          {open && (
            <div className="px-3 pt-3">
              <div className="flex items-center gap-2 rounded-lg bg-white/[0.06] px-3 py-2">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br ${roleDef.accent} text-[11px] font-bold`}
                >
                  {roleDef.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold leading-tight">{roleDef.title}</p>
                  <p className="text-[10px] text-brand-200/60">Active role</p>
                </div>
              </div>
            </div>
          )}

          {/* Nav */}
          <nav className={`flex-1 overflow-y-auto py-2 ${open ? "px-3" : "px-2"}`}>
            {groups.map((g) => {
              const groupItems = items.filter((i) => i.group === g);
              if (groupItems.length === 0) return null;
              return (
                <div key={g} className="mb-1">
                  {open ? (
                    <div className="mb-1 mt-3 px-3 first:mt-0">
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-200/50">
                        {GROUP_LABELS[g]}
                      </span>
                    </div>
                  ) : (
                    <div className="mx-auto my-2 h-px w-5 bg-white/10" />
                  )}
                  {groupItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeId === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => navigate(item.route)}
                        title={!open ? item.label : undefined}
                        className={`mb-0.5 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                          open ? "" : "justify-center px-0"
                        } ${
                          isActive
                            ? "bg-white/[0.14] font-medium text-white"
                            : "text-brand-200/90 hover:bg-white/[0.08] hover:text-white"
                        }`}
                      >
                        <Icon className="h-[18px] w-[18px] flex-shrink-0" />
                        {open && <span>{item.label}</span>}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="border-t border-white/10 p-2">
            <button
              onClick={() => navigate("/profile")}
              className={`mb-1 flex w-full items-center gap-3 rounded-lg transition-colors hover:bg-white/[0.08] ${
                open ? "p-2" : "justify-center p-2"
              }`}
              title={!open ? "Profile" : undefined}
            >
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white/10">
                <User className="h-4 w-4" />
              </div>
              {open && (
                <div className="min-w-0 flex-1 text-left">
                  <p className="truncate text-sm font-medium text-white">{user.handle}</p>
                  <p className="text-[11px] text-brand-200/60">View profile</p>
                </div>
              )}
            </button>
            <div className={`flex ${open ? "gap-1" : "flex-col gap-1"}`}>
              <button
                onClick={toggleTheme}
                title="Toggle theme"
                className={`flex items-center justify-center gap-2 rounded-lg px-3 py-1.5 text-brand-200/90 transition-colors hover:bg-white/10 hover:text-white ${
                  open ? "flex-1" : ""
                }`}
              >
                {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
                {open && <span className="text-xs">{theme === "dark" ? "Light" : "Dark"}</span>}
              </button>
              <button
                onClick={handleLogout}
                title="Logout"
                className={`flex items-center justify-center gap-2 rounded-lg px-3 py-1.5 text-brand-200/90 transition-colors hover:bg-white/10 hover:text-white ${
                  open ? "flex-1" : ""
                }`}
              >
                <LogOut className="h-[18px] w-[18px]" />
                {open && <span className="text-xs">Logout</span>}
              </button>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-gray-50 dark:bg-gray-900">
          <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overscroll-contain p-6">
            {children}
          </div>
        </main>
      </div>

      <ChatbotWidget />
    </div>
  );
}
