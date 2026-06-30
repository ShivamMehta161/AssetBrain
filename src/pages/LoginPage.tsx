import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ROLES } from "../data/roles";
import type { RoleId } from "../types";

export function LoginPage() {
  const { user, loginAs } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      const role = ROLES.find((r) => r.id === user.role);
      navigate(role?.home ?? "/copilot", { replace: true });
    }
  }, [user, navigate]);

  const handleLogin = (role: RoleId) => {
    loginAs(role);
    const def = ROLES.find((r) => r.id === role);
    navigate(def?.home ?? "/copilot", { replace: true });
  };

  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-950 via-brand-950 to-slate-900 text-white">
      <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-6 py-10">
        {/* Brand */}
        <header className="mb-10 flex items-center gap-3">
          <img src="/logo.svg" alt="logo" className="h-11 w-11 rounded-xl" />
          <div>
            <h1 className="text-lg font-bold tracking-tight">Industrial Knowledge Intelligence</h1>
            <p className="text-xs text-brand-200/70">Unified Asset &amp; Operations Brain</p>
          </div>
        </header>

        {/* Hero */}
        <div className="mb-8 max-w-3xl animate-fade-in">
          <span className="ui-pill mb-4 border border-white/15 bg-white/5 text-brand-100">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-400" /> Role-based access
          </span>
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
            One brain for every document,
            <br />
            <span className="bg-gradient-to-r from-brand-300 to-ember-300 bg-clip-text text-transparent">
              every asset, every team.
            </span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-100/80">
            Ingest P&amp;IDs, work orders, procedures, inspections, incidents and regulations — then ask,
            act and stay compliant at the point of need. Choose how you want to sign in.
          </p>
        </div>

        {/* Role picker */}
        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((role) => (
            <button
              key={role.id}
              onClick={() => handleLogin(role.id)}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
            >
              <div className="mb-3 flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${role.accent} text-sm font-bold shadow-lg`}
                >
                  {role.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold">{role.title}</h3>
                  <p className="text-[11px] uppercase tracking-wider text-brand-200/60">Sign in as</p>
                </div>
              </div>
              <p className="mb-4 text-xs leading-relaxed text-brand-100/70">{role.blurb}</p>
              <div className="mb-4 flex flex-wrap gap-1.5">
                {role.capabilities.slice(0, 3).map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-brand-100/80"
                  >
                    <Check className="h-2.5 w-2.5 text-emerald-400" />
                    {c}
                  </span>
                ))}
              </div>
              <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-brand-200 transition-colors group-hover:text-white">
                Enter workspace
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>

        <footer className="mt-8 text-center text-[11px] text-brand-200/50">
          Prototype • Industrial Knowledge Intelligence • Role-based demo access
        </footer>
      </div>
    </div>
  );
}

export default LoginPage;
