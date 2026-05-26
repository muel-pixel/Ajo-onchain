"use client";

import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";
import TabBar from "@/components/TabBar";
import { Button } from "@/components/UI";
import { USER, FAMILY_CIRCLE } from "@/lib/mock-data";
import { Plus, ArrowUpRight, ArrowDownLeft, Bell } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();

  return (
    <PhoneShell>
      <div className="flex-1 overflow-y-auto no-scrollbar pt-4 pb-24">
        {/* Header */}
        <div className="flex justify-between items-center px-6 mb-6">
          <div>
            <h2 className="font-serif text-[22px] leading-tight tracking-tight">
              Hi, <em className="italic text-electric">{USER.name}</em>
            </h2>
            <div className="font-mono text-[10px] text-muted tracking-[0.12em] uppercase mt-0.5">
              {USER.address}
            </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-ink text-white flex items-center justify-center font-serif italic text-[15px] font-medium relative">
            {USER.initials}
            <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-electric border-2 border-white" />
          </button>
        </div>

        {/* Balance card */}
        <div className="mx-6 mb-4 bg-ink text-white rounded-[20px] p-5 relative overflow-hidden">
          <div
            className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-electric opacity-30 blur-3xl"
          />
          <div className="font-mono text-[10px] text-white/60 tracking-[0.14em] uppercase mb-2 relative">
            USDC Balance
          </div>
          <div className="font-serif text-[38px] leading-none relative">
            $0.00
            <small className="font-mono text-[11px] text-white/50 ml-1 tracking-[0.1em]">
              USDC
            </small>
          </div>
          <div className="flex justify-between mt-3.5 pt-3.5 border-t border-white/10 text-[11px] text-white/60 relative">
            <span>
              Active circles · <strong className="text-white font-medium">0</strong>
            </span>
            <span>
              Reputation · <strong className="text-white font-medium">—</strong>
            </span>
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-2.5 px-6 mb-5">
          <button className="bg-white border border-rule-2 rounded-2xl p-4 text-left active:scale-[0.98] transition-transform">
            <div className="font-mono text-[10px] text-electric tracking-[0.16em] uppercase mb-2 flex items-center gap-1">
              <ArrowUpRight size={11} /> Add funds
            </div>
            <div className="font-serif text-lg leading-tight">Bank · Card</div>
            <div className="font-sans text-[11px] text-muted mt-0.5">
              Buy USDC instantly
            </div>
          </button>
          <button className="bg-white border border-rule-2 rounded-2xl p-4 text-left active:scale-[0.98] transition-transform">
            <div className="font-mono text-[10px] text-muted tracking-[0.16em] uppercase mb-2 flex items-center gap-1">
              <ArrowDownLeft size={11} /> Receive
            </div>
            <div className="font-serif text-lg leading-tight">Share QR</div>
            <div className="font-sans text-[11px] text-muted mt-0.5">
              Get paid in USDC
            </div>
          </button>
        </div>

        {/* Notification banner */}
        <div
          onClick={() => router.push("/invite")}
          className="mx-6 mb-5 bg-electric-soft border border-electric rounded-2xl p-3.5 flex items-center gap-3 cursor-pointer active:scale-[0.99] transition-transform"
        >
          <div className="w-9 h-9 rounded-full bg-electric text-white flex items-center justify-center flex-shrink-0">
            <Bell size={16} strokeWidth={2.2} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-sans text-[13px] font-medium text-ink">
              Invite from Aunty Blessing
            </div>
            <div className="font-sans text-[11px] text-muted truncate">
              Family Pot · $150 / month · 6 members
            </div>
          </div>
          <span className="font-mono text-[10px] text-electric font-medium">→</span>
        </div>

        {/* Section label */}
        <div className="px-6 mb-2.5 flex justify-between items-center">
          <div className="font-mono text-[10px] text-muted tracking-[0.16em] uppercase">
            Your circles
          </div>
          <span className="font-mono text-[10px] text-muted">0 active</span>
        </div>

        {/* Empty state */}
        <div className="mx-6 mb-4 bg-paper border border-dashed border-rule rounded-2xl py-7 px-4 text-center">
          <div className="font-serif italic text-[44px] leading-none text-electric mb-2.5">
            ∅
          </div>
          <h3 className="font-serif text-lg mb-1">No circles yet</h3>
          <p className="font-sans text-xs text-muted">
            Start a new ajo or join one you&apos;ve been invited to
          </p>
        </div>

        {/* CTAs */}
        <div className="px-6">
          <Button
            variant="electric"
            icon={<Plus size={16} strokeWidth={2.5} />}
            onClick={() => router.push("/create")}
            className="mb-2.5"
          >
            Start a new circle
          </Button>
          <Button variant="ghost" onClick={() => router.push("/invite")}>
            Paste invite link
          </Button>
        </div>
      </div>

      <TabBar />
    </PhoneShell>
  );
}
