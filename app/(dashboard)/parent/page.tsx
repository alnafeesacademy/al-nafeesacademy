import { requireRole } from "@/lib/auth";

export default async function ParentDashboardPage() {
  const profile = await requireRole(["parent", "super_admin"]);
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">والدین ڈیش بورڈ</h2>
      <p className="text-sm text-gray-600 dark:text-gray-300">
        خوش آمدید، {profile.full_name}۔ آپ کے بچوں کی حاضری، پیش رفت، فیس کھاتہ اور نتائج یہاں نظر آئیں گے۔
      </p>
    </section>
  );
}
