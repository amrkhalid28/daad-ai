import './globals.css'

export const metadata = {
  title: 'ضاد — مساعد ضاد',
  description: 'نحن ضاد — نُنشئ تجارب رقمية تبيع وتؤثر'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-sans bg-brand text-brand-text">{children}</body>
    </html>
  )
}
