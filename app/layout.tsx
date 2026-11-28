import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Cred-Vidhya | Credit that sees the work", description: "A proposed income-linked financial infrastructure platform for India's workforce. Pre-launch." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><div className="preview-banner">Product Preview · Interactive sandbox using sample data</div>{children}</body></html>; }
