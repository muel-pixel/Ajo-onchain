"use client";

import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";
import TopBar from "@/components/TopBar";
import { Button, Eyebrow, Pill } from "@/components/UI";

export default function DefaultSlashedPage() {
  const router = useRouter();

  return (
    <PhoneShell>
      <TopBar title="Family Pot" backHref="/default-recipient" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-8">
        <div className="flex gap-1.5 flex-wrap">
          <Pill variant="warn">Collateral slashed</Pill>
          <Pill>14 days to top up</Pill>
        </div>

        <h1 className="font-serif text-[32px] leading-[1.05] tracking-tight mt-3 mb-2">
          You missed <em className="italic text-electric">round 3</em>.
        </h1>
        <p className="font-sans text-sm text-muted leading-relaxed">
          The contract took $150 from your collateral. Adaeze received her full payout — no one waited.
        </p>

        {/* Warning banner */}
        <div className="bg-warn-soft border border-warn rounded-2xl p-3.5 mt-4 flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-warn text-white flex items-center justify-center font-semibold flex-shrink-0">
            !
          </div>
          <div className="font-sans text-xs leading-snug text-ink">
            <strong className="block font-semibold mb-0.5">
              Your circle slot is safe — for now
            </strong>
            Restore your collateral within 14 days to keep your month-6 payout. After that, you&apos;ll be removed.
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2.5 mt-3.5">
          <div className="bg-electric-soft rounded-[14px] p-3.5">
            <div className="font-mono text-[9px] text-muted tracking-[0.14em] uppercase mb-1.5">
              Your collateral
            </div>
            <div className="font-serif text-2xl leading-none text-electric">$0</div>
            <div className="font-sans text-[11px] text-muted mt-1">Was $150</div>
          </div>
          <div className="bg-ink rounded-[14px] p-3.5 text-white">
            <div className="font-mono text-[9px] text-white/50 tracking-[0.14em] uppercase mb-1.5">
              Reputation
            </div>
            <div className="font-serif text-2xl leading-none">
              61 <em className="not-italic text-[#7fa3ff] text-xs">↓31</em>
            </div>
            <div className="font-sans text-[11px] text-white/50 mt-1">Recoverable</div>
          </div>
        </div>

        {/* Timeline */}
        <Eyebrow className="mt-5 mb-2.5">What happened</Eyebrow>
        <div className="relative pl-5">
          <div className="absolute left-2 top-2 bottom-2 w-[1.5px] bg-rule rounded-sm" />
          <TimelineItem
            state="done"
            date="Dec 20 · 08:00"
            title="Payment due notice sent"
            desc="SMS + push + email · 8 days warning"
          />
          <TimelineItem
            state="done"
            date="Dec 28 · 00:00"
            title="Deadline missed"
            desc="Grace period started · 72 hours"
          />
          <TimelineItem
            state="now"
            date="Dec 31 · 00:00"
            title="Collateral slashed"
            desc="$150 moved from your collateral → pot · automatic"
          />
          <TimelineItem
            state="future"
            date="Jan 14 · 00:00"
            title="Top-up deadline"
            desc="If unpaid, you're removed from round 4 onward"
          />
        </div>

        {/* You're still in */}
        <div className="bg-electric-soft border border-electric rounded-2xl p-4 mt-4">
          <Eyebrow variant="electric">▲ You&apos;re still in the circle</Eyebrow>
          <div className="font-sans text-xs leading-relaxed mt-2">
            Your month-6 payout slot is intact. You&apos;ll still receive{" "}
            <strong>$900</strong> if you stay current from here. Top up now to protect it.
          </div>
        </div>

        <Button
          variant="electric"
          onClick={() => router.push("/circle")}
          showArrow
          className="mt-5"
        >
          Top up $150 collateral
        </Button>
        <button className="w-full mt-2 py-3 text-xs text-muted">
          Leave circle
        </button>
      </div>
    </PhoneShell>
  );
}

function TimelineItem({
  state,
  date,
  title,
  desc,
}: {
  state: "done" | "now" | "future";
  date: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="relative pt-1.5 pb-4">
      <div
        className={`absolute -left-[18px] top-2.5 w-3.5 h-3.5 rounded-full ${
          state === "done"
            ? "bg-success border-success"
            : state === "now"
            ? "bg-electric border-electric shadow-[0_0_0_4px_rgba(0,71,255,0.18)]"
            : "bg-white border-rule border-dashed"
        } border-[1.5px]`}
      />
      <div
        className={`font-mono text-[10px] tracking-[0.1em] uppercase mb-0.5 ${
          state === "now" ? "text-electric" : "text-muted"
        }`}
      >
        {date}
      </div>
      <div className="font-sans text-[13px] font-medium text-ink mb-0.5">{title}</div>
      <div className="font-sans text-[11px] text-muted leading-snug">{desc}</div>
    </div>
  );
}
