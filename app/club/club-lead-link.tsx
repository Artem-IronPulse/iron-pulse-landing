"use client";

import type { ReactNode } from "react";

type ClubLeadLinkProps = {
  href: string;
  className: string;
  children: ReactNode;
};

type MetaPixel = (command: "track", event: "Lead") => void;

export function ClubLeadLink({ href, className, children }: ClubLeadLinkProps) {
  function openClubTelegram() {
    const fbq = (window as Window & { fbq?: MetaPixel }).fbq;
    if (typeof window !== "undefined" && typeof fbq === "function") {
      fbq("track", "Lead");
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
