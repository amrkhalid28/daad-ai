import services from '../../data/services'
import ServiceCard from '../../components/ServiceCard'

export default function ServicesPage() {
  return (
    <main className="container mx-auto p-6">
      <h1 className="text-3xl font-heading mb-6">الخدمات</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((s) => (
          <ServiceCard key={s.slug} service={s} />
        ))}
      </div>
    </main>
  )
}
