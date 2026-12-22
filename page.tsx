import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-slate-900 p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-emerald-800 dark:text-emerald-400 mb-3">
          النفیس اکیڈمی
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
          کورنگ روڈ، بنی گالہ، اسلام آباد
        </p>
        <Link
          href="/login"
          className="inline-flex items-center justify-center w-full rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white py-3 px-4 font-semibold transition"
        >
          لاگ ان کریں
        </Link>
      </div>
    </main>
  );
}
