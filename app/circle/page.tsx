"use client";

import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";
import TopBar from "@/components/TopBar";
import { Avatar, Button, MemberPill, Pill } from "@/components/UI";
import { FAMILY_CIRCLE } from "@/lib/mock-data";

export default function CirclePage() {
  const router = useRouter();
  const circle = FAMILY_CIRCLE;
  const paidCount = circle.members.filter((m) => m.status === "paid").length;

  return (
    <PhoneShell>
      <TopBar title="Family Pot" backHref="/dashboard" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-8">
        <div className="flex gap-1.5 flex-wrap">
          <Pill variant="success">Round {circle.currentRound} of {circle.totalRounds}</Pill>
          <Pill variant="live">Your turn</Pill>
        </div>

        <h1 className="font-serif text-[32px] leading-[1.05] tracking-tight mt-3">
          Aunty Blessing&apos;s <em className="italic text-electric">Family Pot</em>
        </h1>

        {/* Turn strip */}
        <div className="font-mono text-[10px] text-muted tracking-[0.16em] uppercase mt-4 mb-2">
          Payout schedule
        </div>
        <div className="grid grid-cols-6 gap-1.5 mb-3">
          {circle.members
            .slice()
            .sort((a, b) => a.payoutMonth - b.payoutMonth)
            .map((m) => {
              const isPaid = m.payoutMonth < circle.currentRound;
              const isNow = m.payoutMonth === circle.currentRound;
              return (
                <div
                  key={m.id}
                  className={`aspect-square rounded-[10px] flex flex-col items-center justify-center text-[9px] font-medium relative ${
                    isPaid
                      ? "bg-success-soft text-success"
                      : isNow
                      ? "bg-electric text-white shadow-electric"
                      : "bg-paper text-muted"
                  }`}
                >
                  <div
                    className={`font-serif italic text-[13px] leading-none mb-0.5 ${
                      isPaid ? "text-success" : isNow ? "text-white" : "text-ink"
                    }`}
                  >
                    M{m.payoutMonth}
                  </div>
                  {isNow ? "YOU" : m.initials}
                  {isPaid && (
                    <span className="absolute top-0.5 right-1 text-[9px] font-semibold">
                      ✓
                    </span>
                  )}
                </div>
              );
            })}
        </div>

        {/* Countdown card */}
        <div
          className="rounded-[20px] p-5 my-4 text-white relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #0047ff 0%, #0033c4 100%)",
          }}
        >
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
          <div className="font-mono text-[10px] text-white/70 tracking-[0.14em] uppercase mb-1 relative">
            You&apos;ll receive
          </div>
          <div className="flex justify-between items-end relative">
            <div className="font-serif text-4xl leading-none">$900</div>
            <div className="font-mono text-[13px] leading-tight text-right">
              3d 14h
              <span className="block text-[9px] text-white/60 tracking-[0.14em] uppercase">
                Until Dec 1
              </span>
            </div>
          </div>
        </div>

        {/* Contributions */}
        <div className="flex justify-between items-center mb-2.5">
          <div className="font-mono text-[10px] text-muted tracking-[0.16em] uppercase">
            Round 3 contributions
          </div>
          <span className="font-mono text-[10px] text-muted">
            {paidCount} / {circle.totalMembers} paid
          </span>
        </div>

        <div className="space-y-0">
          {circle.members.map((m) => (
            <div
              key={m.id}
              className="flex items-center gap-3 py-3 border-b border-rule-2 last:border-0"
            >
              <Avatar
                initials={m.initials}
                size="sm"
                variant={m.isYou ? "electric" : m.status === "paid" && m.payoutMonth === 1 ? "ink" : "default"}
              />
              <div className="flex-1 min-w-0">
                <div className="font-sans text-sm font-medium">
                  {m.isYou ? "You" : m.name}
                </div>
                <div className="font-sans text-[11px] text-muted mt-0.5">
                  $150 ·{" "}
                  {m.status === "paid"
                    ? `paid Nov ${24 + circle.members.indexOf(m)}`
                    : "due Dec 28"}
                </div>
              </div>
              <MemberPill status={m.status === "due" && m.isYou ? "you" : m.status} />
            </div>
          ))}
        </div>

        {/* Demo: branch to default scenario */}
        <button
          onClick={() => router.push("/default-recipient")}
          className="w-full mt-4 text-[11px] text-muted py-2 underline decoration-dotted underline-offset-2"
        >
          [demo] What if Tobi doesn&apos;t pay? →
        </button>

        <Button
          variant="electric"
          onClick={() => router.push("/contribute")}
          showArrow
          className="mt-3"
        >
          Pay $150 contribution
        </Button>
        <div className="text-center font-sans text-[11px] text-muted mt-2">
          You contribute every round — including your own
        </div>
      </div>
    </PhoneShell>
  );
}
