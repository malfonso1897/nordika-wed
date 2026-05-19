import type { ReactNode } from "react";

import Footer from "./Footer";
import Header from "./Header";

type PublicPageShellProps = {
  children: ReactNode;
  showBenefits?: boolean;
};

export default function PublicPageShell({ children, showBenefits = false }: PublicPageShellProps) {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Header />
      {children}
      <Footer showBenefits={showBenefits} />
    </main>
  );
}