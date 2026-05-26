"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";
import TopBar from "@/components/TopBar";
import { Button, Eyebrow } from "@/components/UI";
import { TRANSACTION_INFO, USER } from "@/lib/mock-data";
import { Lock, Fingerprint } from "lucide-react";

export default function ContributePage() {
  const router = useRouter();
  const [signing, setSigning] = useState(false);

  const handleSign = () => {
    setSigning(true);
    setTimeout(() => router.push("/payout"), 1800);
  };

  return (
    <PhoneShell>
      <TopBar title="Confirm" backHref="/circle" showMenu={false} />

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-8">
        <Eyebrow variant="electric">▲ TRANSACTION PREVIEW</Eyebrow>
        <h1 className="font-serif text-[32px] leading-[1.05] tracking-tight mt-1.5 mb-2">
          Send <em className="italic text-electric">$150</em> to the contract.
        </h1>
        <p className="font-sans text-sm text-muted leading-relaxed">
          Not to a person — to a smart contract that holds the pot until payout day.
        </p>

        {/* Flow diagram */}
        <div className="bg-paper rounded-2xl p-4 flex items-center justify-between gap-2 my-4">
          <div className="flex-1 text-center">
            <div className="w-9 h-9 mx-auto mb-1 rounded-full bg-white border-[1.5px] border-ink flex items-center justify-center font-serif italic text-[13px]">
              {USER.initials}
            </div>
            <div className="font-sans text-[11px] font-medium">You</div>
            <div className="font-mono text-[9px] text-muted tracking-[0.1em] uppercase mt-0.5">
              {USER.address}
            </div>
          </div>
          <div className="flex-shrink-0">
            <div className="w-[30px] border-t-[1.5px] border-dashed border-electric mb-0.5" />
            <div className="font-mono text-[10px] text-electric font-semibold">
              $150 →
            </div>
          </div>
          <div className="flex-1 text-center">
            <div className="w-9 h-9 mx-auto mb-1 rounded-full bg-electric border-[1.5px] border-electric flex items-center justify-center text-white">
              <Lock size={14} strokeWidth={2.5} />
            </div>
            <div className="font-sans text-[11px] font-medium">Contract</div>
            <div className="font-mono text-[9px] text-muted tracking-[0.1em] uppercase mt-0.5">
              {TRANSACTION_INFO.contractAddress}
            </div>
          </div>
        </div>

        {/* Transaction details */}
        <div className="bg-white border border-rule-2 rounded-2xl p-4 mb-3.5">
          <Row label="Amount" valueClass="font-serif text-lg">
            $150.00
          </Row>
          <Row label="Asset">USDC · Base</Row>
          <Row label="Network fee">
            <span className="text-success">Sponsored</span> $0.02
          </Row>
          <Row label="Balance after" border={false}>
            $50.00
          </Row>
        </div>

        {/* What this unlocks */}
        <div className="bg-electric-soft border border-electric rounded-2xl p-4">
          <Eyebrow variant="electric">▲ What this unlocks</Eyebrow>
          <div className="font-sans text-xs leading-relaxed mt-2 text-ink">
            The contract collects from all 6 members, then automatically pays out{" "}
            <strong>$900 to you</strong> on Dec 1.
          </div>
        </div>

        {/* Passkey prompt */}
        <div className="bg-ink text-white rounded-[18px] p-4 flex items-center gap-3 my-3.5">
          <div className="w-10 h-10 rounded-xl bg-electric flex items-center justify-center flex-shrink-0">
            <Fingerprint size={20} strokeWidth={2} />
          </div>
          <div className="text-xs leading-snug">
            <div className="font-medium">Sign with Face ID</div>
            <div className="text-white/60 text-[11px]">
              One tap to authorise · cannot be undone
            </div>
          </div>
        </div>

        <Button
          variant="electric"
          onClick={handleSign}
          disabled={signing}
          icon={<Fingerprint size={16} />}
        >
          {signing ? "Signing…" : "Authorise with Passkey"}
        </Button>
        <Button
          variant="ghost"
          onClick={() => router.push("/circle")}
          className="mt-2"
        >
          Cancel
        </Button>

        {signing && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-6 flex flex-col items-center gap-3 max-w-[280px]">
              <div className="w-14 h-14 rounded-full bg-electric-soft flex items-center justify-center">
                <Fingerprint size={28} className="text-electric animate-pulse" />
              </div>
              <div className="font-sans text-sm text-ink">Broadcasting to Base…</div>
              <div className="font-mono text-[10px] text-muted">
                {TRANSACTION_INFO.txHash}
              </div>
            </div>
          </div>
        )}
      </div>
    </PhoneShell>
  );
}

function Row({
  label,
  children,
  valueClass = "font-mono text-xs font-medium",
  border = true,
}: {
  label: string;
  children: React.ReactNode;
  valueClass?: string;
  border?: boolean;
}) {
  return (
    <div
      className={`flex justify-between items-center py-2.5 ${
        border ? "border-b border-rule-2" : ""
      }`}
    >
      <span className="font-sans text-xs text-muted">{label}</span>
      <span className={`${valueClass} text-ink`}>{children}</span>
    </div>
  );
}
