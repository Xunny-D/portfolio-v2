import { ReactNode } from "react";

import { Head } from "./head";

import { Navbar } from "@/components/navigationBar/navbar";

export default function DefaultLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <div className="relative flex flex-col animate-appearance-in ease-in-out font-fixedsys">
        <Head />
        <Navbar />
        <main className="container mx-auto max-w-9xl flex-grow pt-16 h-fit">
          {children}
        </main>
      </div>
    </div>
  );
}
