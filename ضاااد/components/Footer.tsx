'use client'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-brand text-brand-text p-6 mt-12">
      <div className="container mx-auto text-sm">
        <div className="flex justify-between">
          <div>© {new Date().getFullYear()} ضاد</div>
          <div className="flex gap-4">
            <Link href="/privacy" className="underline">الخصوصية</Link>
            <Link href="/terms" className="underline">الشروط</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
