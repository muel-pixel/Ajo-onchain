"use client";

import { useRouter, usePathname } from "next/navigation";
import { Home, CircleDot, History, User } from "lucide-react";

const tabs = [
  { icon: Home, label: "Home", href: "/dashboard" },
  { icon: CircleDot, label: "Circles", href: "/circle" },
  { icon: History, label: "History", href: "/history" },
  { icon: User, label: "Profile", href: "/profile" },
];

export default function TabBar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="absolute bottom-0 left-0 right-0 h-[76px] bg-white/85 backdrop-blur-xl border-t border-rule-2 flex items-center justify-around px-4 pb-4 z-30">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = pathname.startsWith(tab.href);
        return (
          <button
            key={tab.label}
            onClick={() => router.push(tab.href)}
            className={`flex flex-col items-center gap-0.5 px-2 py-2 transition-colors ${
              isActive ? "text-electric" : "text-muted-2"
            }`}
          >
            <Icon size={22} strokeWidth={2} />
            <span className="font-sans text-[10px] font-medium">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
