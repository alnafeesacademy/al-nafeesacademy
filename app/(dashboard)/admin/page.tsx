import { requireRole } from "@/lib/auth";

export default async function AdminDashboardPage() {
  const profile = await requireRole(["super_admin"]);
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">سپر ایڈمن ڈیش بورڈ</h2>
      <p className="text-sm text-gray-600 dark:text-gray-300">
        خوش آمدید، {profile.full_name}۔ اگلے مراحل میں مالیات، تنخواہیں، طلبہ، حاضری اور آڈٹ لاگ کے ماڈیولز یہاں شامل ہوں گے۔
      </p>
    </section>
  );
}
