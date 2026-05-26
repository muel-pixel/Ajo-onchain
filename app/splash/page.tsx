"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/onboarding");
    }, 3800);
    return () => clearTimeout(timer);
  }, [router]);

  const skipForward = () => router.push("/onboarding");

  // Member nodes positioned around an orbit
  const nodes = [
    { initials: "AB", top: "-16px", left: "50%", transform: "translateX(-50%)" },
    { initials: "UC", top: "30px", right: "0" },
    { initials: "AD", bottom: "30px", right: "0", active: true },
    { initials: "NK", bottom: "-16px", left: "50%", transform: "translateX(-50%)" },
    { initials: "EM", bottom: "30px", left: "0" },
    { initials: "TI", top: "30px", left: "0" },
  ];

  return (
    <PhoneShell>
      <div
        className="flex-1 flex flex-col items-center justify-center text-center px-6 relative cursor-pointer"
        onClick={skipForward}
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(0,71,255,0.18) 0%, transparent 55%)",
        }}
      >
        {/* Orbit + pot */}
        <div className="relative w-60 h-60 mb-9">
          {/* Rotating orbit container */}
          <div className="absolute inset-0 animate-spin-orbit">
            {/* Dashed ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-rule" />

            {/* Member nodes — counter-rotated so they stay upright */}
            {nodes.map((node, i) => (
              <div
                key={i}
                className="absolute w-8 h-8 rounded-full bg-white border-2 border-ink flex items-center justify-center font-serif italic text-sm font-medium animate-spin-orbit-reverse shadow-sm"
                style={{
                  top: node.top,
                  bottom: node.bottom,
                  left: node.left,
                  right: node.right,
                  transform: node.transform,
                  ...(node.active && {
                    background: "#0047ff",
                    color: "#fff",
                    borderColor: "#0047ff",
                    boxShadow:
                      "0 0 0 4px rgba(0,71,255,0.18), 0 4px 12px rgba(0,71,255,0.3)",
                  }),
                }}
              >
                {node.initials}
              </div>
            ))}
          </div>

          {/* Central pot — breathing */}
          <div
            className="absolute top-1/2 left-1/2 w-32 h-32 rounded-full bg-ink flex flex-col items-center justify-center text-white animate-breathe"
            style={{
              boxShadow:
                "0 0 0 1px #0a0e1a, 0 0 0 6px #fff, 0 0 0 7px #d8dce4, 0 12px 40px rgba(0,71,255,0.25)",
              transform: "translate(-50%, -50%)",
            }}
          >
            <div className="font-mono text-[9px] tracking-[0.16em] uppercase text-rule opacity-70">
              round 3 / 6
            </div>
            <div className="font-serif text-3xl mt-0.5 leading-none">$900</div>
            <div className="font-mono text-[9px] tracking-[0.16em] uppercase text-electric mt-1">
              ▲ pot live
            </div>
          </div>
        </div>

        {/* Wordmark */}
        <h1 className="font-serif text-[56px] leading-none tracking-tight mb-3.5 animate-fade-in-up [animation-delay:200ms] [animation-fill-mode:backwards]">
          esusu<em className="italic text-electric">chain</em>
        </h1>

        <p className="font-sans text-sm text-muted leading-relaxed max-w-[240px] animate-fade-in-up [animation-delay:400ms] [animation-fill-mode:backwards]">
          Group savings, made trustless.
          <br />
          The pot rotates. The contract never sleeps.
        </p>

        {/* Loader */}
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 w-20 h-0.5 bg-rule-2 overflow-hidden rounded-sm">
          <div className="absolute inset-0 w-2/5 bg-electric rounded-sm animate-loader-slide" />
        </div>

        {/* Footer */}
        <div className="absolute bottom-6 left-0 right-0 text-center font-mono text-[9px] text-muted tracking-[0.16em] uppercase">
          Connecting · Base mainnet
        </div>
      </div>
    </PhoneShell>
  );
}
