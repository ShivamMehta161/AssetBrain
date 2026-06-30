import {
  LayoutDashboard,
  MessagesSquare,
  FileStack,
  Bot,
  Wrench,
  ShieldCheck,
  Lightbulb,
  Network,
  type LucideIcon,
} from "lucide-react";
import type { RoleId } from "../types";

export type NavGroup = "use" | "intelligence" | "knowledge";

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  route: string;
  group: NavGroup;
  roles: RoleId[]; // which roles can see this item
}

const ALL: RoleId[] = ["operator", "maintenance", "reliability", "compliance", "safety", "manager", "admin"];

export const NAV_ITEMS: NavItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    route: "/overview",
    group: "use",
    roles: ["maintenance", "reliability", "compliance", "safety", "manager", "admin"],
  },
  {
    id: "copilot",
    label: "Knowledge Copilot",
    icon: MessagesSquare,
    route: "/copilot",
    group: "use",
    roles: ALL,
  },
  {
    id: "documents",
    label: "Documents",
    icon: FileStack,
    route: "/documents",
    group: "use",
    roles: ALL,
  },
  {
    id: "agents",
    label: "Agents",
    icon: Bot,
    route: "/agents",
    group: "intelligence",
    roles: ["maintenance", "reliability", "compliance", "safety", "manager", "admin"],
  },
  {
    id: "maintenance",
    label: "Maintenance & RCA",
    icon: Wrench,
    route: "/maintenance",
    group: "intelligence",
    roles: ["maintenance", "reliability", "manager", "admin"],
  },
  {
    id: "compliance",
    label: "Compliance",
    icon: ShieldCheck,
    route: "/compliance",
    group: "intelligence",
    roles: ["compliance", "manager", "admin"],
  },
  {
    id: "lessons",
    label: "Lessons Learned",
    icon: Lightbulb,
    route: "/lessons",
    group: "intelligence",
    roles: ["safety", "maintenance", "reliability", "manager", "admin"],
  },
  {
    id: "ontology",
    label: "Ontology Builder",
    icon: Network,
    route: "/ontology",
    group: "knowledge",
    roles: ["maintenance", "reliability", "compliance", "safety", "manager", "admin"],
  },
];

export const GROUP_LABELS: Record<NavGroup, string> = {
  use: "Work",
  intelligence: "Intelligence",
  knowledge: "Knowledge Graph",
};

export function navForRole(role: RoleId): NavItem[] {
  return NAV_ITEMS.filter((item) => item.roles.includes(role));
}

/** Map a pathname to a nav item id (for active-state highlighting). */
export function routeToNavId(pathname: string): string {
  const found = NAV_ITEMS.find((i) => pathname === i.route || pathname.startsWith(i.route + "/"));
  return found?.id ?? "";
}
