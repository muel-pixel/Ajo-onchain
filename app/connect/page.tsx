"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";
import TopBar from "@/components/TopBar";
import { Eyebrow } from "@/components/UI";
import { Shield, Mail, ChevronRight, Lock } from "lucide-react";

export default function ConnectPage() {
  const router = useRouter();
  const [connecting, setConnecting] = useState(false);

  const handleConnect = (method: string) => {
    setConnecting(true);
    setTimeout(() => router.push("/dashboard"), 1200);
  };

  return (
    <PhoneShell>
      <TopBar title="Connect" backHref="/onboarding" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-8">
        {/* Animated shield icon */}
        <div className="relative w-20 h-20 mx-auto mb-6 mt-2">
          <div className="absolute inset-0 bg-electric-soft rounded-full flex items-center justify-center">
            <Shield size={36} className="text-electric" strokeWidth={1.8} />
          </div>
          <div className="absolute -inset-1.5 orbit-dash animate-spin-slow" />
        </div>

        <h1 className="font-serif text-[32px] leading-[1.05] tracking-tight text-center mb-2">
          Your savings, <em className="italic text-electric">your keys</em>.
        </h1>
        <p className="font-sans text-sm text-muted leading-relaxed text-center mb-6">
          Set up a savings account in seconds — no seed phrase to write down.
        </p>

        {/* Passkey — primary */}
        <button
          onClick={() => handleConnect("passkey")}
          disabled={connecting}
          className="w-full bg-electric-soft border-[1.5px] border-electric rounded-2xl p-3.5 flex items-center gap-3 mb-2 hover:bg-electric-soft/80 active:scale-[0.99] transition-all"
        >
          <div className="w-[38px] h-[38px] rounded-xl bg-electric text-white flex items-center justify-center flex-shrink-0">
            <Lock size={18} strokeWidth={2} />
          </div>
          <div className="flex-1 text-left">
            <div className="font-sans text-sm font-medium text-ink">
              Continue with Passkey
            </div>
            <div className="font-sans text-[11px] text-muted">
              Face ID · Touch ID · Recommended
            </div>
          </div>
          <ChevronRight size={14} className="text-muted" />
        </button>

        {/* Email — secondary */}
        <button
          onClick={() => handleConnect("email")}
          disabled={connecting}
          className="w-full bg-white border-[1.5px] border-rule-2 rounded-2xl p-3.5 flex items-center gap-3 hover:border-electric hover:bg-electric-soft active:scale-[0.99] transition-all"
        >
          <div className="w-[38px] h-[38px] rounded-xl bg-paper text-ink flex items-center justify-center flex-shrink-0">
            <Mail size={18} strokeWidth={2} />
          </div>
          <div className="flex-1 text-left">
            <div className="font-sans text-sm font-medium text-ink">
              Continue with Email
            </div>
            <div className="font-sans text-[11px] text-muted">
              Magic link · backup option
            </div>
          </div>
          <ChevronRight size={14} className="text-muted" />
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4 font-mono text-[10px] text-muted tracking-[0.16em] uppercase">
          <span className="flex-1 h-px bg-rule" />
          Crypto-native?
          <span className="flex-1 h-px bg-rule" />
        </div>

        {/* Wallet grid */}
        <div className="grid grid-cols-2 gap-2">
          {[
            { name: "MetaMask", letter: "M", from: "#f5841f", to: "#e2761b" },
            { name: "Coinbase", letter: "C", from: "#0047ff", to: "#0047ff" },
            { name: "Rainbow", letter: "R", from: "#ff4d8d", to: "#7c5cff" },
            { name: "WalletConnect", letter: "W", from: "#3b99fc", to: "#006fff" },
          ].map((wallet) => (
            <button
              key={wallet.name}
              onClick={() => handleConnect(wallet.name)}
              disabled={connecting}
              className="bg-white border-[1.5px] border-rule-2 rounded-xl px-2.5 py-3 flex items-center gap-2 text-xs font-medium text-ink hover:border-electric active:scale-[0.98] transition-all"
            >
              <span
                className="w-6 h-6 rounded-md flex items-center justify-center font-serif font-semibold text-[13px] text-white flex-shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${wallet.from}, ${wallet.to})`,
                }}
              >
                {wallet.letter}
              </span>
              {wallet.name}
            </button>
          ))}
        </div>

        <div className="mt-4 text-center">
          <Eyebrow>⛓ Base mainnet · Sponsored gas</Eyebrow>
        </div>

        {connecting && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-6 flex flex-col items-center gap-3 max-w-[280px]">
              <div className="w-10 h-10 rounded-full border-2 border-electric border-t-transparent animate-spin" />
              <div className="font-sans text-sm text-ink">Setting up your account…</div>
            </div>
          </div>
        )}
      </div>
    </PhoneShell>
  );
}
