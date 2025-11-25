'use client'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-brand p-4 text-brand-text">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-lg font-heading">ضاد</div>
        <div className="flex gap-4">
          <Link href="/" className="hover:underline">الرئيسية</Link>
          <Link href="/services" className="hover:underline">الخدمات</Link>
          <Link href="/blog" className="hover:underline">المدونة</Link>
          <Link href="/admin" className="hover:underline">لوحة الإدارة</Link>
        </div>
      </div>
    </nav>
  )
}
