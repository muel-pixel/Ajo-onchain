"use client";

import { ReactNode } from "react";

interface PhoneShellProps {
  children: ReactNode;
  showStatus?: boolean;
}

export default function PhoneShell({ children, showStatus = true }: PhoneShellProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-paper p-0 md:p-8 relative overflow-hidden">
      {/* Ambient electric glow on desktop */}
      <div
        className="absolute inset-0 pointer-events-none hidden md:block"
        style={{
          background:
            "radial-gradient(circle at 10% 0%, rgba(0,71,255,0.18) 0%, transparent 30%), radial-gradient(circle at 90% 100%, rgba(0,71,255,0.18) 0%, transparent 40%)",
        }}
      />

      <div
        className="device-shell relative w-full md:w-[380px] md:h-[780px] h-screen"
      >
        {/* Notch — desktop only */}
        <div className="phone-notch hidden md:block absolute top-3 left-1/2 -translate-x-1/2 w-[110px] h-7 bg-ink rounded-2xl z-50" />

        {/* Status bar */}
        {showStatus && (
          <div className="phone-status hidden md:flex absolute top-[18px] left-6 right-6 justify-between items-center text-[13px] font-semibold text-ink z-40">
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
              <span className="inline-flex gap-[2px] items-end h-2.5">
                <span className="w-[3px] h-1 bg-ink rounded-sm" />
                <span className="w-[3px] h-1.5 bg-ink rounded-sm" />
                <span className="w-[3px] h-2 bg-ink rounded-sm" />
                <span className="w-[3px] h-2.5 bg-ink rounded-sm" />
              </span>
              <span className="relative w-6 h-[11px] border-[1.2px] border-ink rounded-sm">
                <span className="absolute left-[1.5px] top-[1.5px] bottom-[1.5px] w-[80%] bg-ink rounded-[1px]" />
                <span className="absolute -right-[3px] top-[2.5px] w-[2px] h-1 bg-ink rounded-r-sm" />
              </span>
            </div>
          </div>
        )}

        {/* Content area */}
        <div
          className="phone-content absolute inset-0 flex flex-col overflow-hidden"
          style={{ paddingTop: "var(--phone-pad-top, 56px)" }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
