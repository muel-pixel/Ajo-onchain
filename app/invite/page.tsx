"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";
import TopBar from "@/components/TopBar";
import { Avatar, Button, MemberPill, Pill } from "@/components/UI";
import { PENDING_CIRCLE } from "@/lib/mock-data";
import { Link2, Copy, GripVertical, Check } from "lucide-react";

export default function InvitePage() {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const inviteUrl = `esusuchain.app/join/${PENDING_CIRCLE.id}`;
  const stakedCount = PENDING_CIRCLE.members.filter((m) => m.status === "staked").length;
  const isReady = stakedCount === PENDING_CIRCLE.totalMembers;

  const copyLink = () => {
    navigator.clipboard?.writeText(inviteUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <PhoneShell>
      <TopBar title="Step 3 of 3" backHref="/create" showMenu={false} />

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-8">
        <Pill variant="warn" className="mb-2">
          PENDING · {stakedCount} OF {PENDING_CIRCLE.totalMembers} JOINED
        </Pill>

        <h1 className="font-serif text-[32px] leading-[1.05] tracking-tight mt-2 mb-2">
          {PENDING_CIRCLE.name.split("Family Pot")[0]}
          <em className="italic text-electric">Family Pot</em>
        </h1>
        <p className="font-sans text-sm text-muted leading-relaxed">
          Circle starts automatically when all 6 stake their collateral.
        </p>

        {/* Invite link card */}
        <div className="mt-5 bg-electric-soft border-[1.5px] border-dashed border-electric rounded-2xl p-3.5 flex items-center gap-2.5">
          <Link2 size={18} className="text-electric flex-shrink-0" />
          <div className="flex-1 min-w-0 font-mono text-[11px] text-ink font-medium truncate">
            {inviteUrl}
          </div>
          <button
            onClick={copyLink}
            className="bg-electric text-white px-3 py-2 rounded-full font-sans text-[11px] font-medium flex items-center gap-1 active:scale-95 transition-transform"
          >
            {copied ? <Check size={11} strokeWidth={2.5} /> : <Copy size={11} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        {/* Members order */}
        <div className="mt-5 mb-2.5 flex justify-between items-center">
          <div className="font-mono text-[10px] text-muted tracking-[0.16em] uppercase">
            Members & payout order
          </div>
          <span className="font-mono text-[10px] text-muted">↕ drag</span>
        </div>

        <div className="space-y-1.5">
          {PENDING_CIRCLE.members.map((member, i) => (
            <div
              key={member.id}
              className="flex items-center gap-2.5 p-3 bg-paper rounded-xl"
            >
              <span className="font-serif italic text-lg text-electric w-5 text-center flex-shrink-0">
                {i + 1}
              </span>
              <GripVertical size={14} className="text-muted-2 cursor-grab flex-shrink-0" />
              <Avatar
                initials={member.initials}
                size="sm"
                variant={member.isYou ? "electric" : member.status === "staked" ? "ink" : "default"}
              />
              <div className="flex-1 min-w-0">
                <div className="font-sans text-[13px] font-medium">
                  {member.isYou ? "You" : member.name}
                </div>
                <div className="font-sans text-[10px] text-muted mt-0.5">
                  {member.status === "staked"
                    ? `collects in month ${member.payoutMonth}`
                    : member.status === "joined"
                    ? "collateral pending"
                    : "not yet joined"}
                </div>
              </div>
              <MemberPill status={member.status} />
            </div>
          ))}
        </div>

        <Button
          variant={isReady ? "electric" : "primary"}
          onClick={() => router.push("/circle")}
          className={`mt-5 ${!isReady ? "opacity-40 cursor-not-allowed" : ""}`}
        >
          {isReady ? "Start circle" : `Start circle (${stakedCount} / ${PENDING_CIRCLE.totalMembers} ready)`}
        </Button>

        {!isReady && (
          <button
            onClick={() => router.push("/circle")}
            className="w-full mt-2 text-xs text-muted py-3 underline"
          >
            [demo] Skip ahead to active circle →
          </button>
        )}
      </div>
    </PhoneShell>
  );
}
