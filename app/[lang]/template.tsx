import type { ReactNode } from "react";

/** Each route arrives like a card slid onto the desk. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
