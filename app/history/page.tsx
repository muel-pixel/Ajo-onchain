"use client";

import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";
import TabBar from "@/components/TabBar";
import { Button, MemberPill } from "@/components/UI";
import { HISTORY_CIRCLES, USER } from "@/lib/mock-data";
import { FileText, FileDown, Plus } from "lucide-react";

export default function HistoryPage() {
  const router = useRouter();

  return (
    <PhoneShell>
      <div className="flex-1 overflow-y-auto no-scrollbar pt-4 pb-24">
        {/* Header */}
        <div className="flex justify-between items-center px-6 mb-6">
          <div>
            <h2 className="font-serif text-[22px] leading-tight tracking-tight">
              Your <em className="italic text-electric">record</em>
            </h2>
            <div className="font-mono text-[10px] text-muted tracking-[0.12em] uppercase mt-0.5">
              3 circles · 0 defaults
            </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-ink text-white flex items-center justify-center font-serif italic text-[15px] font-medium">
            {USER.initials}
          </button>
        </div>

        {/* Reputation card */}
        <div className="mx-6 mb-4 bg-ink text-white rounded-[20px] p-5 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 80% 50%, rgba(0,71,255,0.4) 0%, transparent 60%)",
            }}
          />
          <div className="flex justify-between items-baseline relative mb-3">
            <span className="font-mono text-[10px] text-white/60 tracking-[0.14em] uppercase">
              Reputation score
            </span>
            <span className="bg-electric text-white font-mono text-[9px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-full">
              Trusted
            </span>
          </div>
          <div className="font-serif text-[56px] leading-none flex items-baseline gap-1.5 mb-3 relative">
            <em className="italic text-electric">{USER.reputation}</em>
            <small className="font-mono text-[11px] text-white/50 font-medium">/ 100</small>
          </div>
          <div className="h-1 bg-white/10 rounded-sm overflow-hidden relative">
            <div
              className="h-full rounded-sm"
              style={{
                width: `${USER.reputation}%`,
                background: "linear-gradient(90deg, #0047ff 0%, #7fa3ff 100%)",
              }}
            />
          </div>
          <div className="font-sans text-[11px] text-white/60 mt-2.5 relative">
            Eligible for circles up to{" "}
            <strong className="text-white">$5,000 / member</strong>
          </div>
        </div>

        {/* Stat row */}
        <div className="grid grid-cols-2 gap-2.5 mx-6 mb-5">
          <div className="bg-paper rounded-[14px] p-3.5">
            <div className="font-mono text-[9px] text-muted tracking-[0.14em] uppercase mb-1.5">
              Total in
            </div>
            <div className="font-serif text-2xl leading-none">$2,250</div>
          </div>
          <div className="bg-paper rounded-[14px] p-3.5">
            <div className="font-mono text-[9px] text-muted tracking-[0.14em] uppercase mb-1.5">
              Total out
            </div>
            <div className="font-serif text-2xl leading-none text-electric">$2,250</div>
          </div>
        </div>

        <div className="px-6 mb-2.5 flex justify-between items-center">
          <div className="font-mono text-[10px] text-muted tracking-[0.16em] uppercase">
            Circles
          </div>
          <span className="font-mono text-[10px] text-muted">3 total</span>
        </div>

        {/* Circles list */}
        <div className="px-6 space-y-2.5">
          {HISTORY_CIRCLES.map((c) => (
            <div
              key={c.id}
              className="bg-white border border-rule-2 rounded-2xl p-4 flex items-center gap-3.5"
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center font-serif italic text-base flex-shrink-0 ${
                  c.status === "completed"
                    ? "bg-ink text-white"
                    : "bg-electric text-white"
                }`}
              >
                {c.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-sans text-sm font-medium truncate">{c.name}</div>
                <div className="font-sans text-[11px] text-muted mt-0.5">
                  {c.members} members · {c.rounds} rounds
                </div>
              </div>
              <div className="text-right">
                <div className="font-serif text-lg leading-none mb-1">${c.amount}</div>
                <MemberPill status={c.status === "completed" ? "paid" : "due"} />
              </div>
            </div>
          ))}
        </div>

        {/* Export buttons */}
        <div className="grid grid-cols-2 gap-2.5 mt-4 px-6">
          <Button variant="ghost" icon={<FileText size={14} />} className="!text-xs">
            Export CSV
          </Button>
          <Button variant="ghost" icon={<FileDown size={14} />} className="!text-xs">
            Export PDF
          </Button>
        </div>

        <div className="px-6 mt-3">
          <Button
            variant="electric"
            icon={<Plus size={16} strokeWidth={2.5} />}
            onClick={() => router.push("/create")}
          >
            Start another circle
          </Button>
        </div>
      </div>

      <TabBar />
    </PhoneShell>
  );
}
