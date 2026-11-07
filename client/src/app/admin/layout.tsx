import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin Workspace | DevStak", template: "%s | DevStak Admin" },
  robots: { index: false, follow: false, noarchive: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
