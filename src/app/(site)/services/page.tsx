// The repair clinic's list page, where the menu's "Grooming" link goes. It lists every clinic
// with a link to its own page. Until an editor adds a clinic in /admin, it says so honestly and
// explains what the clinic will be, instead of showing an empty page.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

// The clinic's picture, from the media library (the seed uploads it). To use another one, upload it
// in /admin and put its file name here.
const CLINIC_IMAGE = 'clinic-tools'

export const metadata: Metadata = {
  title: 'Grooming',
  description: 'Book a time slot at the Great Grooming repair clinic and bring your bicycle for a check or a repair.',
}

export default async function ClinicsPage() {
  const payload = await getPayload({ config })
  // Newest first: the clinic added last is usually the one that is on now.
  const clinics = (await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 1, limit: 20 })).docs
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: CLINIC_IMAGE } }, limit: 1 })).docs[0]

  return (
    <div className="pb-6">
      <PageTitle
        title="Grooming"
        intro="Scroll down to view all our service offerings, and book a session with us now!"
        image={imageFrom(picture)}
      />
      {clinics.length === 0 ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">Bookings open soon</p>
          <p>When it opens, you can book a time slot on this page and bring your bicycle for a check or a repair.</p>
        </Notice>
      ) : (
        <ul className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-4 lg:grid-cols-[repeat(4,minmax(0,1fr))] lg:gap-6">
          {clinics.map((clinic) => (
            <li key={clinic.id} className="grid min-w-0">
              <FramedCard title={clinic.name} href={`/services/${clinic.slug}`} image={imageFrom(clinic.image) ?? imageFrom(picture)} accent="coral" headingLevel="h2">
                <p className="font-semibold">{formatWhen(clinic)}</p>
                <p>{clinic.summary}</p>
                <ButtonLink href={`/services/${clinic.slug}`} className="mt-auto w-full max-w-full whitespace-normal bg-ink px-3 text-center text-canvas hover:bg-ink hover:text-canvas">Book a time slot</ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
