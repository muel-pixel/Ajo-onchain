"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";
import TopBar from "@/components/TopBar";
import { Button, Eyebrow } from "@/components/UI";

export default function CreatePage() {
  const router = useRouter();
  const [name, setName] = useState("Aunty Blessing's Family Pot");
  const [amount, setAmount] = useState(150);
  const [members, setMembers] = useState(6);
  const [order, setOrder] = useState<"random" | "manual">("manual");

  const totalPerRound = amount * members;

  return (
    <PhoneShell>
      <TopBar title="Step 1 of 3" backHref="/dashboard" showMenu={false} />

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-8">
        <Eyebrow variant="electric">▲ TERMS</Eyebrow>
        <h1 className="font-serif text-[32px] leading-[1.05] tracking-tight mt-1.5 mb-2">
          Set the <em className="italic text-electric">rules</em>.
        </h1>
        <p className="font-sans text-sm text-muted leading-relaxed mb-6">
          Once members join, these can&apos;t change.
        </p>

        <Field label="Circle name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3.5 rounded-xl bg-paper border-[1.5px] border-transparent focus:border-electric focus:bg-white outline-none font-sans text-sm transition-colors"
          />
        </Field>

        <Field label="Per-round contribution">
          <div className="flex gap-2.5">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
              className="flex-1 px-4 py-3.5 rounded-xl bg-paper border-[1.5px] border-transparent focus:border-electric focus:bg-white outline-none font-serif text-xl transition-colors"
            />
            <div className="flex items-center px-3.5 bg-paper rounded-xl font-mono text-xs text-muted tracking-[0.06em] font-medium">
              USDC
            </div>
          </div>
          <div className="font-sans text-[11px] text-muted mt-1.5">
            ≈ ₦{(amount * 1650).toLocaleString()} at today&apos;s rate
          </div>
        </Field>

        <div className="grid grid-cols-2 gap-2.5">
          <Field label="Members">
            <input
              type="number"
              value={members}
              onChange={(e) => setMembers(Number(e.target.value) || 0)}
              className="w-full px-4 py-3.5 rounded-xl bg-paper border-[1.5px] border-transparent focus:border-electric focus:bg-white outline-none font-sans text-sm transition-colors"
            />
          </Field>
          <Field label="Frequency">
            <select
              defaultValue="Monthly"
              className="w-full px-4 py-3.5 rounded-xl bg-paper border-[1.5px] border-transparent focus:border-electric focus:bg-white outline-none font-sans text-sm appearance-none transition-colors"
            >
              <option>Monthly</option>
              <option>Bi-weekly</option>
              <option>Weekly</option>
            </select>
          </Field>
        </div>

        <Field label="Payout order">
          <div className="bg-paper rounded-xl p-1 flex gap-1">
            <button
              onClick={() => setOrder("random")}
              className={`flex-1 py-2.5 rounded-[9px] text-center text-xs font-medium transition-all ${
                order === "random"
                  ? "bg-white text-ink shadow-sm"
                  : "text-muted"
              }`}
            >
              Random
            </button>
            <button
              onClick={() => setOrder("manual")}
              className={`flex-1 py-2.5 rounded-[9px] text-center text-xs font-medium transition-all ${
                order === "manual"
                  ? "bg-white text-ink shadow-sm"
                  : "text-muted"
              }`}
            >
              Manual
            </button>
          </div>
          <div className="font-sans text-[11px] text-muted mt-1.5">
            {order === "manual"
              ? "You'll arrange the order on the next step"
              : "A fair random order using on-chain RNG"}
          </div>
        </Field>

        {/* Pot summary card */}
        <div className="bg-electric-soft border border-electric rounded-2xl p-4 mt-3.5">
          <div className="font-mono text-[10px] text-electric tracking-[0.16em] uppercase mb-2.5">
            Pot summary
          </div>
          <SummaryRow label="Each round" value={`$${totalPerRound}`} large />
          <SummaryRow label="Total each member saves" value={`$${totalPerRound}`} />
          <SummaryRow label="Duration" value={`${members} months`} />
          <SummaryRow label="Collateral on join" value={`$${amount}`} />
        </div>

        <Button
          variant="electric"
          onClick={() => router.push("/invite")}
          showArrow
          className="mt-5"
        >
          Continue
        </Button>
      </div>
    </PhoneShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-3.5">
      <div className="font-sans text-xs font-medium text-ink mb-1.5">{label}</div>
      {children}
    </div>
  );
}

function SummaryRow({
  label,
  value,
  large = false,
}: {
  label: string;
  value: string;
  large?: boolean;
}) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-electric/15 last:border-0 last:pb-0">
      <span className="font-sans text-xs text-muted">{label}</span>
      <span
        className={
          large
            ? "font-serif text-lg"
            : "font-mono text-xs font-medium text-ink"
        }
      >
        {value}
      </span>
    </div>
  );
}
