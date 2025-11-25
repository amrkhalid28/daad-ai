import Link from 'next/link'

export default function ServiceCard({ service }: { service: any }) {
  return (
    <article className="p-4 border rounded bg-white/5">
      <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
      <p className="text-sm mb-4">{service.shortDesc}</p>
      <Link href={`/services/${service.slug}`} className="text-brand-accent underline">
        التفاصيل
      </Link>
    </article>
  )
}
