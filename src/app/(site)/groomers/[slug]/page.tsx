// One groomer, /groomers/<slug>: the other side of the many-to-many. It lists every service
// that has this groomer, read through the join on groomers (src/collections/Groomers.ts).
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findGroomer = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'groomers', where: { slug: { equals: slug } }, depth: 1, limit: 1, joins: { services: { limit: 100 } } })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const groomer = await findGroomer((await params).slug)
  return groomer ? { title: groomer.name } : {}
}

export default async function GroomerPage({ params }: Props) {
  const groomer = await findGroomer((await params).slug)
  if (!groomer) notFound()
  const services = (groomer.services?.docs ?? []).filter((service) => typeof service === 'object')

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title={groomer.name} intro={groomer.description} />
      <section aria-labelledby="services" className="grid gap-3 px-6 sm:px-10 lg:px-14">
        <h2 id="services" className="text-2xl">{services.length === 0 ? 'No service has this groomer yet' : `Services by ${groomer.name}`}</h2>
        <ul className="grid gap-1">
          {services.map((service) => (
            <li key={service.id}>
              <Link href={`/services/${service.slug}`}>{service.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}