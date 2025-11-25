import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import services from '../data/services'

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="container mx-auto p-6">
        <Hero />
      </header>

      <section className="container mx-auto p-6">
        <h2 className="text-2xl font-heading mb-4">خدماتنا</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>
    </main>
  )
}
