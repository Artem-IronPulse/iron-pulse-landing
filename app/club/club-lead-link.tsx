"use client";

import type { ReactNode } from "react";

type ClubLeadLinkProps = {
  href: string;
  className: string;
  children: ReactNode;
};

export function ClubLeadLink({ href, className, children }: ClubLeadLinkProps) {
  function openClubTelegram() {
    if (typeof window !== "undefined" && typeof (window as any).fbq === "function") {
      (window as any).fbq("track", "Lead");
    }
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={openClubTelegram}
    >
      {children}
      <span className="sr-only">, откроется в новой вкладке</span>
    </a>
  );
}
