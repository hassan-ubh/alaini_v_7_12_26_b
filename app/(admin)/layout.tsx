import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = {
  title: {
    default: "AlAini Administration",
    template: "%s | AlAini Administration",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b1228",
  colorScheme: "light",
};

export default function AdminRootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="admin-root" dir="ltr" lang="en">{children}</div>
  );
}
