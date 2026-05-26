"use client";

import { ReactNode, ButtonHTMLAttributes } from "react";
import { ArrowRight } from "lucide-react";

// ============ BUTTON ============
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "electric" | "ghost" | "danger";
  showArrow?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  showArrow = false,
  icon,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "w-full px-4 py-4 rounded-full font-medium text-sm flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.98]";

  const variants = {
    primary:
      "bg-ink text-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/30",
    electric:
      "bg-electric text-white shadow-electric hover:-translate-y-0.5 hover:shadow-electric-lg",
    ghost:
      "bg-transparent text-ink border-[1.5px] border-rule hover:bg-paper",
    danger:
      "bg-danger text-white hover:-translate-y-0.5 hover:shadow-lg",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon}
      {children}
      {showArrow && <ArrowRight size={14} strokeWidth={2} />}
    </button>
  );
}

// ============ PILL ============
interface PillProps {
  variant?: "default" | "electric" | "success" | "warn" | "danger" | "dark" | "live";
  children: ReactNode;
  className?: string;
}

export function Pill({ variant = "default", children, className = "" }: PillProps) {
  const variants = {
    default: "bg-paper text-ink",
    electric: "bg-electric-soft text-electric",
    success: "bg-success-soft text-success",
    warn: "bg-warn-soft text-warn",
    danger: "bg-danger-soft text-danger",
    dark: "bg-ink text-white",
    live: "bg-electric-soft text-electric",
  };

  const showDot = variant === "live" || variant === "electric" || variant === "success" || variant === "warn";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[9px] font-medium tracking-[0.14em] uppercase ${variants[variant]} ${className}`}
    >
      {showDot && (
        <span
          className={`w-[5px] h-[5px] rounded-full bg-current ${
            variant === "live" || variant === "electric" ? "animate-pulse-dot" : ""
          }`}
        />
      )}
      {children}
    </span>
  );
}

// ============ AVATAR ============
interface AvatarProps {
  initials: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "electric" | "ink";
  className?: string;
}

export function Avatar({
  initials,
  size = "md",
  variant = "default",
  className = "",
}: AvatarProps) {
  const sizes = {
    sm: "w-7 h-7 text-[11px]",
    md: "w-9 h-9 text-sm",
    lg: "w-11 h-11 text-base",
  };

  const variants = {
    default: "bg-paper border-ink text-ink",
    electric: "bg-electric border-electric text-white shadow-[0_0_0_3px_rgba(0,71,255,0.18)]",
    ink: "bg-ink border-ink text-white",
  };

  return (
    <div
      className={`rounded-full border-[1.5px] flex items-center justify-center font-serif italic font-medium flex-shrink-0 ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {initials}
    </div>
  );
}

// ============ MEMBER PILL (status) ============
interface MemberPillProps {
  status:
    | "paid"
    | "due"
    | "pending"
    | "slashed"
    | "staked"
    | "joined"
    | "invited"
    | "you";
}

export function MemberPill({ status }: MemberPillProps) {
  const styles: Record<string, string> = {
    paid: "bg-success-soft text-success",
    due: "bg-electric text-white",
    pending: "bg-paper text-muted",
    slashed: "bg-electric-soft text-electric",
    staked: "bg-success-soft text-success",
    joined: "bg-paper text-ink",
    invited: "bg-ink text-white",
    you: "bg-electric text-white",
  };

  const labels: Record<string, string> = {
    paid: "paid",
    due: "action",
    pending: "pending",
    slashed: "slashed",
    staked: "staked",
    joined: "joined",
    invited: "invited",
    you: "action",
  };

  return (
    <span
      className={`font-mono text-[9px] tracking-[0.14em] uppercase font-medium px-2 py-0.5 rounded-full ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

// ============ EYEBROW ============
export function Eyebrow({
  children,
  variant = "default",
  className = "",
}: {
  children: ReactNode;
  variant?: "default" | "electric";
  className?: string;
}) {
  return (
    <div
      className={`font-mono text-[10px] tracking-[0.16em] uppercase ${
        variant === "electric" ? "text-electric" : "text-muted"
      } ${className}`}
    >
      {children}
    </div>
  );
}
