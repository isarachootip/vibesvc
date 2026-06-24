import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { OfflineIndicator } from "@/components/OfflineIndicator";
import { cn } from "@/lib/utils";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Service Center Hub",
  description: "ระบบจัดการซ่อม — End-to-End Repair Management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={cn(inter.className, "min-h-screen antialiased selection:bg-blue-100 selection:text-blue-900")}>
        <LanguageProvider>
          <Navbar />
          <main className="container mx-auto py-6 px-4 relative z-10">
            {children}
          </main>
          <OfflineIndicator />
        </LanguageProvider>
      </body>
    </html>
  );
}
