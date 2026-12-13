"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { BarChart3, Building2, HelpCircle, LogOut, UserPlus, X } from "lucide-react";
import { toast } from "sonner";
import Logo from "@/src/components/shared/Logo";
import Button from "@/src/components/forms/button";
import { cn } from "@/src/lib/utils";
import { Routes } from "@/src/lib/routes";
import { useLogoutMutation } from "@/src/Network/platformApi/auth";
import { useAuthStore } from "@/src/lib/stores/authStore";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { label: "Overview", href: Routes.DASHBOARD, icon: BarChart3 },
  { label: "Schools", href: Routes.SCHOOLS, icon: Building2 },
  { label: "Invite users", href: Routes.USERS, icon: UserPlus },
];

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const [logoutMutation] = useLogoutMutation();

  const handleSignOut = () => {
    logoutMutation()
      .unwrap()
      .catch(() => {
        // If logout call fails (expired token), proceed with local cleanup anyway
      })
      .finally(() => {
        clearAuth();
        toast.success("Signed out successfully");
        router.push(Routes.LOGIN);
      });
  };

  return (
    <>
      {isOpen && (
        <Button type="button" variant="ghost" aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-40 min-h-0 rounded-none bg-slate-950/40 p-0 backdrop-blur-sm hover:bg-slate-950/40 focus:ring-0 lg:hidden" />
      )}
      <aside className={cn("fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-800 bg-[#0c1727] text-white transition-transform duration-300 lg:translate-x-0", isOpen ? "translate-x-0" : "-translate-x-full")}>
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="rounded-xl bg-white px-3 py-2"><Logo size="md" priority /></div>
          <Button type="button" variant="ghost" size="sm" onClick={onClose} className="min-h-0 rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white lg:hidden" aria-label="Close sidebar"><X className="h-5 w-5" /></Button>
        </div>
        <div className="px-6 pb-3 pt-7 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">Workspace</div>
        <nav className="flex-1 space-y-1.5 px-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href} onClick={onClose} className={cn("flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors", isActive ? "bg-primary-500 text-white shadow-lg shadow-primary-500/15" : "text-slate-300 hover:bg-white/7 hover:text-white")}>
                <Icon className="h-5 w-5" />{item.label}
              </Link>
            );
          })}
        </nav>
        <div className="m-4 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold"><HelpCircle className="h-4 w-4 text-primary-200" />Need assistance?</div>
          <p className="mt-2 text-xs leading-5 text-slate-400">Contact the product team for help with client operations.</p>
        </div>
        <div className="border-t border-white/10 p-4">
          <button type="button" onClick={handleSignOut} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/7 hover:text-white">
            <LogOut className="h-5 w-5" />Sign out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
