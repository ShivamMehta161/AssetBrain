import { useNavigate } from "react-router-dom";
import { UserCog, Check, LogOut, RefreshCw } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import { ROLE_MAP } from "../data/roles";
import { navForRole } from "../data/nav";

export function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  const roleDef = ROLE_MAP[user.role];
  const items = navForRole(user.role);

  return (
    <div>
      <PageHeader
        title="Profile & Access"
        subtitle="Your role determines what you can see and do across the platform."
        icon={<UserCog className="h-5 w-5" />}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Identity card */}
        <div className="ui-card p-6 lg:col-span-1">
          <div
            className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${roleDef.accent} text-xl font-bold text-white shadow-lg`}
          >
            {roleDef.initials}
          </div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">{roleDef.title}</h2>
          <p className="mt-0.5 font-mono text-xs text-gray-400">{user.handle}</p>
          <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">{roleDef.blurb}</p>

          <div className="mt-5 flex gap-2">
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="ui-btn ui-btn-secondary flex-1"
            >
              <RefreshCw className="h-4 w-4" /> Switch role
            </button>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="ui-btn ui-btn-ghost"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Capabilities + access */}
        <div className="space-y-4 lg:col-span-2">
          <div className="ui-card p-6">
            <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">Capabilities</h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {roleDef.capabilities.map((c) => (
                <div
                  key={c}
                  className="flex items-center gap-2 rounded-lg border border-gray-100 px-3 py-2 text-sm text-gray-700 dark:border-gray-700 dark:text-gray-300"
                >
                  <Check className="h-4 w-4 text-emerald-500" /> {c}
                </div>
              ))}
            </div>
          </div>

          <div className="ui-card p-6">
            <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">Accessible workspaces</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((i) => {
                const Icon = i.icon;
                return (
                  <button
                    key={i.id}
                    onClick={() => navigate(i.route)}
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-700 transition-colors hover:border-brand-300 hover:bg-brand-50/50 dark:border-gray-700 dark:text-gray-300 dark:hover:border-brand-700 dark:hover:bg-brand-900/20"
                  >
                    <Icon className="h-4 w-4 text-brand-500" /> {i.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
