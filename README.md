# النفیس اکیڈمی (Al-Nafees Academy) — مرحلہ 2 (لاگ ان اور رول ڈیش بورڈ)

## کیا شامل ہے
- پروجیکٹ کی مکمل بنیاد (Next.js + Tailwind CSS + اردو RTL / انگریزی / عربی + PWA)
- محفوظ لاگ ان اور لاگ آؤٹ سسٹم (Supabase Auth، کوئی ڈیمو لاگ ان نہیں)
- سرور سائیڈ رول کنٹرول (`super_admin`, `nazim`, `teacher`, `parent`)
- آڈٹ لاگ ہیلپر اور ڈیٹابیس RLS پالیسیاں
- چاروں کرداروں کے لیے الگ ڈیش بورڈ صفحات

## چلانے کا طریقہ
1. `.env.example` کو کاپی کر کے `.env.local` نام دیں اور اپنی Supabase کیز لگائیں۔
2. `supabase/migrations/0001_foundation.sql` کو Supabase SQL Editor میں چلائیں۔
3. `npm install` اور پھر `npm run dev` چلائیں۔
