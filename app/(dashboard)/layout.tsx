import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth";
import { LogoutButton } from "@/components/LogoutButton";

const roleLabels: Record<string, string> = {
  super_admin: "سپر ایڈمن",
  nazim: "ناظمِ شعبہ",
  teacher: "استاد",
  parent: "والدین",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950">
      <header className="sticky top-0 z-10 border-b border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-emerald-800 dark:text-emerald-400">
            النفیس اکیڈمی
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {profile.full_name} — {roleLabels[profile.role] ?? profile.role}
          </p>
        </div>
        <LogoutButton />
      </header>
      <main className="max-w-5xl mx-auto p-4">{children}</main>
    </div>
  );
}
