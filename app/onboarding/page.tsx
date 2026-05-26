"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PhoneShell from "@/components/PhoneShell";
import { Button } from "@/components/UI";
import { Shield, Check } from "lucide-react";

const CHAPTERS = [
  {
    eyebrow: "CHAPTER 01 / 04",
    headline: ["An ajo as old as ", "family", "."],
    body: "You know how it works. Six people, six months, one pot in rotation. The problem was never the model — it was the organiser.",
    ctaLabel: "Next",
  },
  {
    eyebrow: "CHAPTER 02 / 04",
    headline: ["Now the ", "contract", " holds the pot."],
    body: "Money in. Money out. On schedule. Without a middleman who can disappear.",
    ctaLabel: "Next",
  },
  {
    eyebrow: "CHAPTER 03 / 04",
    headline: ["If someone misses — the ", "circle holds", "."],
    body: "Every member stakes one round's worth as collateral. Miss a payment, and that collateral covers the pot. No one waits, no one loses out.",
    ctaLabel: "Next",
  },
  {
    eyebrow: "CHAPTER 04 / 04",
    headline: ["You're ", "set", "."],
    body: "Create a circle with people you trust, or join one you've been invited to. The contract handles the rest.",
    ctaLabel: "Create my account",
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [chapter, setChapter] = useState(0);

  const next = () => {
    if (chapter < 3) {
      setChapter(chapter + 1);
    } else {
      router.push("/connect");
    }
  };

  const skip = () => router.push("/connect");
  const c = CHAPTERS[chapter];

  return (
    <PhoneShell>
      <div className="flex-1 flex flex-col px-6 relative overflow-hidden">
        {/* Skip button */}
        <button
          onClick={skip}
          className="absolute top-2 right-6 text-sm text-muted px-2 py-1"
        >
          Skip
        </button>

        {/* Progress bars */}
        <div className="flex gap-1.5 mb-6 pt-3">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-[3px] flex-1 bg-rule rounded-sm overflow-hidden relative"
            >
              {i < chapter && <div className="absolute inset-0 bg-ink" />}
              {i === chapter && (
                <div
                  key={`fill-${chapter}`}
                  className="absolute inset-0 bg-electric"
                  style={{
                    animation: "fill-progress 2.5s ease-out forwards",
                    transformOrigin: "left",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Content (re-keyed on chapter change for fade-in) */}
        <div key={chapter} className="flex-1 flex flex-col page-fade">
          <div className="font-mono text-[10px] text-muted tracking-[0.18em] uppercase mb-2">
            {c.eyebrow.split(" / ")[0]}{" "}
            <span className="text-electric">
              / {c.eyebrow.split(" / ")[1]}
            </span>
          </div>
          <h2 className="font-serif text-[36px] leading-[1.05] tracking-tight mb-3.5">
            {c.headline[0]}
            <em className="italic text-electric">{c.headline[1]}</em>
            {c.headline[2]}
          </h2>
          <p className="font-sans text-sm leading-relaxed text-muted mb-6">
            {c.body}
          </p>

          {/* Illustration per chapter */}
          <div className="flex-1 flex items-center justify-center min-h-[200px] my-2 mb-4">
            <ChapterIllustration chapter={chapter} />
          </div>

          <Button
            variant={chapter === 3 ? "electric" : "primary"}
            onClick={next}
            showArrow
          >
            {c.ctaLabel}
          </Button>
          {chapter === 3 && (
            <button
              onClick={() => router.push("/dashboard")}
              className="mt-2 text-sm text-muted text-center w-full py-3"
            >
              I have an invite link
            </button>
          )}
        </div>
      </div>
    </PhoneShell>
  );
}

function ChapterIllustration({ chapter }: { chapter: number }) {
  if (chapter === 0) {
    return (
      <div className="relative w-56 h-56">
        <svg viewBox="0 0 220 220" className="w-full h-full">
          <circle
            cx="110"
            cy="110"
            r="78"
            fill="none"
            stroke="#d8dce4"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <g
            fontFamily="Instrument Serif, serif"
            fontStyle="italic"
            fontSize="13"
            textAnchor="middle"
          >
            <g>
              <circle cx="110" cy="32" r="18" fill="#fff" stroke="#0a0e1a" strokeWidth="2" />
              <text x="110" y="37" fill="#0a0e1a">AB</text>
            </g>
            <g>
              <circle cx="178" cy="71" r="18" fill="#fff" stroke="#0a0e1a" strokeWidth="2" />
              <text x="178" y="76" fill="#0a0e1a">UC</text>
            </g>
            <g>
              <circle cx="178" cy="149" r="18" fill="#fff" stroke="#0a0e1a" strokeWidth="2" />
              <text x="178" y="154" fill="#0a0e1a">NK</text>
            </g>
            <g>
              <circle cx="110" cy="188" r="18" fill="#fff" stroke="#0a0e1a" strokeWidth="2" />
              <text x="110" y="193" fill="#0a0e1a">EM</text>
            </g>
            <g>
              <circle cx="42" cy="149" r="18" fill="#fff" stroke="#0a0e1a" strokeWidth="2" />
              <text x="42" y="154" fill="#0a0e1a">TI</text>
            </g>
            <g>
              <circle
                cx="42"
                cy="71"
                r="18"
                fill="#fff"
                stroke="#0047ff"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
              <text x="42" y="76" fill="#0047ff">??</text>
            </g>
          </g>
          <g transform="translate(110 110)">
            <circle r="30" fill="#0a0e1a" />
            <text
              y="6"
              textAnchor="middle"
              fontFamily="Instrument Serif, serif"
              fontSize="20"
              fill="#fff"
              fontStyle="italic"
            >
              $$
            </text>
          </g>
          <defs>
            <marker
              id="arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M 0 0 L 8 4 L 0 8 z" fill="#0047ff" />
            </marker>
          </defs>
          <path
            d="M 92 92 L 58 76"
            stroke="#0047ff"
            strokeWidth="2"
            strokeDasharray="4 3"
            fill="none"
            markerEnd="url(#arrow)"
          />
        </svg>
        <div
          className="absolute top-2.5 -right-2.5 font-mono text-[10px] tracking-[0.14em] uppercase text-electric bg-white px-2.5 py-1.5 border-[1.5px] border-electric rounded-sm"
          style={{ transform: "rotate(8deg)" }}
        >
          Trust broken
        </div>
      </div>
    );
  }

  if (chapter === 1) {
    return (
      <div className="w-full max-w-[280px] flex flex-col gap-3.5">
        {[
          { num: "i", title: "Members contribute", desc: "Each person sends their share into the contract" },
          { num: "ii", title: "Contract holds & verifies", desc: "No human signs off, no one has a key", highlight: true },
          { num: "iii", title: "Payout, on the date", desc: "Whoever's turn it is — gets paid automatically" },
        ].map((step, i) => (
          <div
            key={i}
            className={`flex items-center gap-3.5 p-3.5 rounded-2xl border ${
              step.highlight
                ? "border-electric bg-electric-soft"
                : "border-rule-2 bg-white"
            }`}
          >
            <div className="font-serif italic text-2xl text-electric w-7 flex-shrink-0">
              {step.num}
            </div>
            <div>
              <div className="font-sans text-[13px] font-semibold text-ink">
                {step.title}
              </div>
              <div className="font-sans text-xs text-muted leading-snug">
                {step.desc}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (chapter === 2) {
    return (
      <div className="relative w-60 h-60">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Card 1 — collateral */}
          <div
            className="absolute w-[200px] bg-white border-[1.5px] border-ink rounded-2xl p-4 shadow-md"
            style={{ transform: "rotate(-8deg) translateX(-30px)", zIndex: 1 }}
          >
            <div className="flex justify-between items-center font-mono text-[9px] tracking-[0.14em] uppercase text-muted mb-2.5">
              <span>collateral</span>
              <span>locked</span>
            </div>
            <div className="font-serif text-3xl leading-none">$150</div>
            <div className="font-sans text-[11px] text-muted mt-1">held by contract</div>
          </div>
          {/* Card 2 — pot */}
          <div
            className="absolute w-[200px] bg-ink text-white border-[1.5px] border-ink rounded-2xl p-4 shadow-lg"
            style={{
              transform: "rotate(4deg) translateX(20px) translateY(20px)",
              zIndex: 2,
            }}
          >
            <div className="flex justify-between items-center font-mono text-[9px] tracking-[0.14em] uppercase text-white/50 mb-2.5">
              <span>auto-cover</span>
              <span>active</span>
            </div>
            <div className="font-serif text-3xl leading-none">$900</div>
            <div className="font-sans text-[11px] text-white/60 mt-1">pot stays whole</div>
          </div>
        </div>
        {/* Shield badge */}
        <div
          className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-electric text-white flex items-center justify-center shadow-electric"
          style={{ zIndex: 5 }}
        >
          <Shield size={18} fill="white" strokeWidth={0} />
        </div>
      </div>
    );
  }

  // Chapter 3 — ready
  return (
    <div className="w-full max-w-[280px]">
      <div className="grid grid-cols-2 gap-2.5 mb-5">
        <div className="bg-white border border-rule-2 rounded-xl p-3.5">
          <div className="font-mono text-[9px] text-muted tracking-[0.14em] uppercase mb-1.5">
            Avg circle
          </div>
          <div className="font-serif text-2xl leading-none">
            6 <em className="not-italic text-electric">people</em>
          </div>
        </div>
        <div className="bg-white border border-rule-2 rounded-xl p-3.5">
          <div className="font-mono text-[9px] text-muted tracking-[0.14em] uppercase mb-1.5">
            Saved so far
          </div>
          <div className="font-serif text-2xl leading-none">
            $2.4<em className="not-italic text-electric">m</em>
          </div>
        </div>
      </div>
      <div className="bg-electric-soft border border-electric rounded-2xl p-4">
        <div className="font-mono text-[9px] text-electric tracking-[0.18em] uppercase mb-2.5">
          Before you begin
        </div>
        {[
          "Passkey login — no seed phrase to memorise.",
          "First circle's network fees are sponsored.",
          "You can leave any time, between rounds.",
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-2.5 py-1 text-[13px]">
            <span className="w-4 h-4 rounded-full bg-electric text-white flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check size={10} strokeWidth={3} />
            </span>
            <span className="text-ink">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
