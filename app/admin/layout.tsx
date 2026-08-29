import { Metadata } from "next";

import { AuthGuard } from "@/components/admin/auth-guard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Private Admin Dashboard",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between">
          <span className="font-bold text-xl tracking-tight text-primary">Admin CMS</span>
        </div>
      </header>
      <main className="flex-1 container py-8">
        {children}
      </main>
    </div>
  );
}
