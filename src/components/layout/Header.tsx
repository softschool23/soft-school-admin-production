"use client";

import { Bell, ChevronDown, Menu } from "lucide-react";
import Button from "@/src/components/forms/button";
import { useGetMeQuery } from "@/src/Network/platformApi/auth";

interface HeaderProps { onOpenMenu: () => void; }

const Header = ({ onOpenMenu }: HeaderProps) => {
  const { data: user } = useGetMeQuery();

  const initials = user
    ? `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase()
    : "—";
  const fullName = user ? `${user.firstName} ${user.lastName}` : "Loading...";
  const role = user?.roleName ?? "";

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-card/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      <Button type="button" variant="outline" size="sm" onClick={onOpenMenu} className="rounded-xl p-2.5 text-muted-foreground lg:hidden" aria-label="Open navigation">
        <Menu className="h-5 w-5" />
      </Button>
      <div className="hidden lg:block">
        <p className="text-sm font-medium text-muted-foreground">Super Admin Portal</p>
      </div>
      <div className="ml-auto flex items-center gap-3">
        <Button type="button" variant="outline" size="sm" className="relative rounded-xl p-2.5 text-muted-foreground" aria-label="Notifications">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-card" />
        </Button>
        <Button type="button" variant="ghost" className="flex items-center gap-3 rounded-xl p-1.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100 text-sm font-bold text-primary-700 dark:bg-primary-700 dark:text-primary-100">
            {initials}
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-bold text-foreground">{fullName}</span>
            <span className="block text-xs text-muted-foreground capitalize">{role}</span>
          </span>
          <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" />
        </Button>
      </div>
    </header>
  );
};

export default Header;
