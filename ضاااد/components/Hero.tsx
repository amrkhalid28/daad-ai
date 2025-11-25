import Link from 'next/link'

export default function Hero() {
  return (
    <section className="bg-brand p-8 rounded-lg text-brand-text">
      <div className="container mx-auto">
        <h1 className="text-4xl font-heading mb-2">نحن ضاد — نُنشئ تجارب رقمية تبيع وتؤثر</h1>
        <p className="mb-4">خدمات متكاملة: إنشاء متاجر، تصميم واجهات، حملات إعلانية، SEO، وإدارة سوشيال — حلول عملية ومُثبتة.</p>
        <div className="flex gap-3">
          <Link href="/contact" className="bg-accent text-brand py-2 px-4 rounded">اطلب تحليل مجاني</Link>
          <Link href="/services" className="border border-brand-text text-brand-text py-2 px-4 rounded">الخدمات</Link>
        </div>
      </div>
    </section>
  )
}
