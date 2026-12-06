import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ClubBrandHeader } from "./club-brand-header";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function ClubLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <ClubBrandHeader />
      {children}
    </div>
  );
}
