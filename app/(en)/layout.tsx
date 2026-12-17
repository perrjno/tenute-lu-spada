import type { Viewport } from "next";
import RootShell, { buildMetadata } from "@/components/RootShell";

export const metadata = buildMetadata("en");
export const viewport: Viewport = { themeColor: "#1e352b", width: "device-width", initialScale: 1 };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
