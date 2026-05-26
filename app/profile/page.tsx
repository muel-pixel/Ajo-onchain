"use client";

import PhoneShell from "@/components/PhoneShell";
import TabBar from "@/components/TabBar";
import { Avatar, Pill } from "@/components/UI";
import { USER } from "@/lib/mock-data";
import { Settings, Shield, LogOut, ExternalLink } from "lucide-react";

export default function ProfilePage() {
  return (
    <PhoneShell>
      <div className="flex-1 overflow-y-auto no-scrollbar pt-4 pb-24 px-6">
        <h2 className="font-serif text-[22px] leading-tight tracking-tight mb-5">
          Your <em className="italic text-electric">profile</em>
        </h2>

        <div className="bg-ink text-white rounded-[20px] p-5 mb-5 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-electric/20 to-transparent" />
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-electric mx-auto mb-3 flex items-center justify-center font-serif italic text-3xl">
              {USER.initials}
            </div>
            <div className="font-serif text-2xl mb-1">{USER.name}</div>
            <div className="font-mono text-[10px] text-white/60 tracking-[0.14em] uppercase mb-3">
              {USER.address}
            </div>
            <Pill variant="electric">Trusted · Score {USER.reputation}</Pill>
          </div>
        </div>

        <div className="space-y-2">
          {[
            { icon: Settings, label: "Settings", desc: "Notifications, language, currency" },
            { icon: Shield, label: "Security", desc: "Passkeys, recovery, sessions" },
            { icon: ExternalLink, label: "View on explorer", desc: "Your wallet on Base" },
            { icon: LogOut, label: "Log out", desc: "Sign out of your account" },
          ].map((item) => (
            <button
              key={item.label}
              className="w-full bg-white border border-rule-2 rounded-2xl p-4 flex items-center gap-3.5 active:scale-[0.99] transition-transform"
            >
              <div className="w-10 h-10 rounded-xl bg-paper flex items-center justify-center flex-shrink-0">
                <item.icon size={18} className="text-ink" strokeWidth={2} />
              </div>
              <div className="flex-1 text-left">
                <div className="font-sans text-sm font-medium">{item.label}</div>
                <div className="font-sans text-[11px] text-muted mt-0.5">{item.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <TabBar />
    </PhoneShell>
  );
}
