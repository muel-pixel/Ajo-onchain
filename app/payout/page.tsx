"use client";

import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";
import TopBar from "@/components/TopBar";
import { Avatar, Button } from "@/components/UI";
import { TRANSACTION_INFO } from "@/lib/mock-data";
import { Check } from "lucide-react";

export default function PayoutPage() {
  const router = useRouter();

  return (
    <PhoneShell>
      <TopBar title="Round 3 · Complete" backHref="/circle" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-8">
        {/* Receipt */}
        <div className="bg-white border border-rule-2 rounded-2xl p-5 relative overflow-hidden">
          <div className="perforation-top" />
          <div className="perforation-bottom" />

          {/* Head */}
          <div className="text-center pb-4 border-b-[1.5px] border-dashed border-rule mb-3.5">
            <div className="w-14 h-14 rounded-full bg-success-soft text-success flex items-center justify-center mx-auto mb-3 animate-pop-in">
              <Check size={28} strokeWidth={3} />
            </div>
            <div className="font-serif text-[42px] leading-none mb-1">
              <em className="italic text-electric">$900</em>.00
            </div>
            <div className="font-sans text-xs text-muted">
              USDC received · Dec 1 · 00:00:14
            </div>
          </div>

          {/* Receipt details */}
          <ReceiptRow label="From" value={TRANSACTION_INFO.contractAddress} />
          <ReceiptRow label="To" value="0x7a4f…3e21" highlight />
          <ReceiptRow label="Tx hash" value={`${TRANSACTION_INFO.txHash} ↗`} />
          <ReceiptRow label="Block" value={TRANSACTION_INFO.block} />
          <ReceiptRow label="Network" value={TRANSACTION_INFO.network} last />
        </div>

        {/* Celebration */}
        <div className="text-center mt-5 mb-2">
          <h2 className="font-serif text-[28px] leading-tight tracking-tight">
            The pot <em className="italic text-electric">rotated</em>. Yours, on time.
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2.5 mt-4">
          <div className="bg-paper rounded-[14px] p-3.5">
            <div className="font-mono text-[9px] text-muted tracking-[0.14em] uppercase mb-1.5">
              Saved so far
            </div>
            <div className="font-serif text-2xl leading-none">$450</div>
            <div className="font-sans text-[11px] text-muted mt-1">3 contributions</div>
          </div>
          <div className="bg-paper rounded-[14px] p-3.5">
            <div className="font-mono text-[9px] text-muted tracking-[0.14em] uppercase mb-1.5">
              Net this circle
            </div>
            <div className="font-serif text-2xl leading-none text-electric">+$450</div>
            <div className="font-sans text-[11px] text-muted mt-1">3 of 6 rounds</div>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2.5 mt-4">
          <Button variant="primary" className="!text-[13px] !py-3.5">
            Withdraw to bank
          </Button>
          <Button variant="ghost" className="!text-[13px] !py-3.5">
            View on explorer
          </Button>
        </div>

        {/* What's next */}
        <div className="font-mono text-[10px] text-muted tracking-[0.16em] uppercase mt-5 mb-2.5">
          What&apos;s next
        </div>
        <div className="bg-white border border-rule-2 rounded-2xl p-4 flex items-center gap-3">
          <Avatar initials="NK" variant="ink" />
          <div className="flex-1">
            <div className="font-sans text-[13px] font-medium">Round 4 starts Dec 1</div>
            <div className="font-sans text-[11px] text-muted mt-0.5">
              Nkechi collects · You owe $150 by Dec 28
            </div>
          </div>
        </div>

        <Button
          variant="electric"
          onClick={() => router.push("/history")}
          showArrow
          className="mt-5"
        >
          See full history
        </Button>
      </div>
    </PhoneShell>
  );
}

function ReceiptRow({
  label,
  value,
  highlight = false,
  last = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  last?: boolean;
}) {
  return (
    <div
      className={`flex justify-between items-center py-2.5 ${
        !last ? "border-b border-rule-2" : ""
      }`}
    >
      <span className="font-sans text-xs text-muted">{label}</span>
      <span
        className={`font-mono text-xs font-medium ${
          highlight ? "text-electric" : "text-ink"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
