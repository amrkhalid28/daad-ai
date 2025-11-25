# مساعد ضاد — Starter Web App

مستودع البداية لتطبيق "مساعد ضاد" — Next.js + TypeScript + Tailwind (RTL-first)

ملخص سريع:
- Next.js (app router) + TypeScript
- Tailwind CSS مع ثيم مخصص للهوية البصرية
- Prisma (Postgres) مع نماذج `Service` و `Lead`
- NextAuth.js skeleton + API routes (stubs)

متطلبات محلية:
- Node.js 18+
- pnpm أو npm
- Postgres (محلي أو عبر خدمة)

تشغيل محلي (PowerShell):

```powershell
copy .env.example .env
# أدخل قيم DATABASE_URL و NEXTAUTH_SECRET و SMTP
pnpm install
pnpm prisma:generate
pnpm prisma:migrate dev --name init
pnpm dev
```

ملفات مهمة:
- `app/` — صفحات التطبيق
- `components/` — مكونات قابلة لإعادة الاستخدام
- `prisma/schema.prisma` — نموذج قاعدة البيانات
- `.env.example` — متغيرات البيئة المطلوبة

لمزيد من التفاصيل راجع الأقسام في المشروع.
