import services from '../../../../data/services'
import Accordion from '../../../../components/Accordion'

interface Props {
  params: { slug: string }
}

export default function ServiceDetail({ params }: Props) {
  const service = services.find((s) => s.slug === params.slug)
  if (!service) return <div className="p-6">الخدمة غير موجودة</div>

  return (
    <main className="container mx-auto p-6">
      <h1 className="text-3xl font-heading mb-2">{service.title}</h1>
      <p className="mb-6">{service.shortDesc}</p>

      <section>
        <h2 className="text-2xl mb-4">التزاماتنا</h2>
        <div className="space-y-4">
          {service.obligations.map((o: any) => (
            <Accordion key={o.title} title={o.heading} actionPoint={o.actionPoint}>
              <h3 className="font-semibold">{o.title}</h3>
              <ul className="list-disc mr-6 mt-2">
                {o.bullets.map((b: string, i: number) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </Accordion>
          ))}
        </div>
      </section>
    </main>
  )
}
