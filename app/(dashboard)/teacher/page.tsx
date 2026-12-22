import { requireRole } from "@/lib/auth";

export default async function TeacherDashboardPage() {
  const profile = await requireRole(["teacher", "super_admin"]);
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">اساتذہ ڈیش بورڈ</h2>
      <p className="text-sm text-gray-600 dark:text-gray-300">
        خوش آمدید، {profile.full_name}۔ آپ کی تفویض شدہ کلاس، یومیہ حاضری، سبق اور ڈائری کے ماڈیولز یہاں آئیں گے۔
      </p>
    </section>
  );
}
