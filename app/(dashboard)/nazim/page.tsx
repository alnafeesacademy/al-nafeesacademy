import { requireRole } from "@/lib/auth";

export default async function NazimDashboardPage() {
  const profile = await requireRole(["nazim", "super_admin"]);
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">ناظمِ شعبہ ڈیش بورڈ</h2>
      <p className="text-sm text-gray-600 dark:text-gray-300">
        خوش آمدید، {profile.full_name}۔ اپنے شعبے کی کلاسیں، طلبہ، اہداف اور آف لائن حاضری امپورٹ یہاں دستیاب ہوں گے۔
      </p>
    </section>
  );
}
