"use client";

import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";
import TopBar from "@/components/TopBar";
import { Avatar, Button, MemberPill, Pill } from "@/components/UI";
import { DEFAULT_CIRCLE } from "@/lib/mock-data";
import { Check, Plus, X, Shield } from "lucide-react";

export default function DefaultRecipientPage() {
  const router = useRouter();

  return (
    <PhoneShell>
      <TopBar title="Family Pot" backHref="/circle" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-8">
        <div className="flex gap-1.5 flex-wrap">
          <Pill variant="success">Pot secured</Pill>
          <Pill variant="electric">1 default · auto-resolved</Pill>
        </div>

        <h1 className="font-serif text-[32px] leading-[1.05] tracking-tight mt-3 mb-2">
          Tobi missed. <em className="italic text-electric">You&apos;re still paid.</em>
        </h1>
        <p className="font-sans text-sm text-muted leading-relaxed">
          The contract slashed his collateral to keep the pot whole. No vote, no chase, no delay.
        </p>

        {/* Alert banner */}
        <div className="bg-electric-soft border border-electric rounded-2xl p-3.5 mt-4 flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-electric text-white flex items-center justify-center flex-shrink-0">
            <Check size={14} strokeWidth={2.5} />
          </div>
          <div className="font-sans text-xs leading-snug text-ink">
            <strong className="block font-semibold mb-0.5">
              Round 3 is whole · $900 ready
            </strong>
            Payout still arrives Dec 1, 00:00 GMT. You&apos;ll receive your full amount as planned.
          </div>
        </div>

        {/* Pot math */}
        <div className="font-mono text-[10px] text-muted tracking-[0.16em] uppercase mt-5 mb-2.5">
          Pot math · round 3
        </div>
        <div className="bg-white border border-rule-2 rounded-2xl p-4">
          <MathRow
            icon={<Plus size={14} strokeWidth={2.5} />}
            label="5 members paid"
            value="+ $750.00"
            color="success"
          />
          <MathRow
            icon={<X size={14} strokeWidth={2.5} />}
            label="Tobi (no payment)"
            value="$0.00"
            color="muted"
            strikethrough
          />
          <MathRow
            icon={<Shield size={14} strokeWidth={2.5} />}
            label="Tobi's collateral slashed"
            value="+ $150.00"
            color="electric"
          />
          <div className="flex justify-between items-center border-t-[1.5px] border-ink mt-2 pt-3.5">
            <span className="font-sans text-xs font-semibold text-ink">Total pot</span>
            <span className="font-serif text-2xl">$900.00</span>
          </div>
        </div>

        {/* Contribution status */}
        <div className="font-mono text-[10px] text-muted tracking-[0.16em] uppercase mt-5 mb-1">
          Contribution status
        </div>
        {DEFAULT_CIRCLE.members.map((m) => (
          <div
            key={m.id}
            className="flex items-center gap-3 py-3 border-b border-rule-2 last:border-0"
          >
            <Avatar
              initials={m.initials}
              size="sm"
              variant={m.isYou ? "electric" : m.payoutMonth === 1 ? "ink" : "default"}
            />
            <div className="flex-1 min-w-0">
              <div className="font-sans text-sm font-medium">
                {m.isYou ? "You" : m.name}
              </div>
              <div className="font-sans text-[11px] text-muted mt-0.5">
                {m.status === "slashed" ? "Covered by collateral" : "$150 paid"}
              </div>
            </div>
            <MemberPill status={m.status} />
          </div>
        ))}

        <Button
          variant="electric"
          onClick={() => router.push("/payout")}
          showArrow
          className="mt-5"
        >
          Continue to payout
        </Button>
        <Button
          variant="ghost"
          onClick={() => router.push("/default-slashed")}
          className="mt-2"
        >
          See Tobi&apos;s view of this
        </Button>
      </div>
    </PhoneShell>
  );
}

function MathRow({
  icon,
  label,
  value,
  color,
  strikethrough = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: "success" | "muted" | "electric";
  strikethrough?: boolean;
}) {
  const colors = {
    success: "text-success",
    muted: "text-muted-2",
    electric: "text-electric",
  };

  return (
    <div className="flex justify-between items-center py-2 text-[13px]">
      <span className="flex items-center gap-2 text-muted">
        {icon}
        {label}
      </span>
      <span className={`font-mono font-medium ${colors[color]} ${strikethrough ? "line-through" : ""}`}>
        {value}
      </span>
    </div>
  );
}
