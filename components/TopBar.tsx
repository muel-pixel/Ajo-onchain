"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, MoreVertical } from "lucide-react";

interface TopBarProps {
  title?: string;
  showMenu?: boolean;
  backHref?: string;
  onBack?: () => void;
}

export default function TopBar({
  title,
  showMenu = true,
  backHref,
  onBack,
}: TopBarProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) return onBack();
    if (backHref) return router.push(backHref);
    router.back();
  };

  return (
    <div className="flex justify-between items-center px-6 pt-2 pb-3.5">
      <button
        onClick={handleBack}
        className="w-9 h-9 rounded-full bg-paper flex items-center justify-center active:scale-95 transition-transform"
        aria-label="Back"
      >
        <ChevronLeft size={16} className="stroke-ink" strokeWidth={2} />
      </button>
      {title && (
        <div className="text-sm font-medium text-ink truncate max-w-[60%]">{title}</div>
      )}
      {showMenu ? (
        <button
          className="w-9 h-9 rounded-full bg-paper flex items-center justify-center active:scale-95 transition-transform"
          aria-label="Menu"
        >
          <MoreVertical size={16} className="stroke-ink" strokeWidth={2} />
        </button>
      ) : (
        <div className="w-9 h-9" />
      )}
    </div>
  );
}
