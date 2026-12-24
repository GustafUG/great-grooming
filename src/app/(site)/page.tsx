// The home page. It shows what a user comes to do: book the repair clinic. Everything on it comes from
// the records editors keep in /admin (the home page's title and intro, the clinic, and the pricing rule
// in the Site facts global), never from a copy typed here, so a fact changed in /admin is right on
// every page at once.
import { getPayload } from 'payload'
import Image from 'next/image'
import Link from 'next/link'
import { CalendarCheck, Cat, Dog, Heart } from 'lucide-react'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Hero } from '@/components/site/Hero'
import { Notice } from '@/components/site/Notice'
import { Badge } from '@/components/ui/badge'
import { SITE_NAME } from '@/content/campus-cycle'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

// Read the database on every visit, never once while the site is built: editors' changes then show
// at once, and the build needs no database.
export const dynamic = 'force-dynamic'

// The home page's picture, from the media library. To use another one, upload it in /admin and put
// its file name here.
const HOME_IMAGE = 'workshop-tools'
const CLINIC_IMAGE = 'clinic-tools'

export default async function HomePage() {
  const payload = await getPayload({ config })
  // One after the other, not all at once: simple to read, and quick enough for a page this small.
  const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, depth: 1, limit: 1 })).docs[0]
  const headerPicture = (await payload.find({ collection: 'media', where: { filename: { contains: HOME_IMAGE } }, limit: 1 })).docs[0]
  const clinicPicture = (await payload.find({ collection: 'media', where: { filename: { contains: CLINIC_IMAGE } }, limit: 1 })).docs[0]
  const heroPicture = imageFrom(home?.image) ?? imageFrom(headerPicture)
  const sharedClinicPicture = imageFrom(clinicPicture)
  // The newest clinic: the one a user can book now.
  const clinics = (await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 1, limit: 4 })).docs
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  return (
    <div className="grid pb-section">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        image={heroPicture}
        actions={
          <ButtonLink href="/services" size="lg">
            Grooming Services
          </ButtonLink>
        }
      />

      <section aria-labelledby="grooming" className="grid gap-block py-section">
        <Badge tone="coral">Let us clean your pet</Badge>
        <h2 id="grooming" className="text-3xl">Grooming</h2>
        {clinics.length > 0 ? (
          <ul className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-4 lg:grid-cols-[repeat(4,minmax(0,1fr))] lg:gap-6">
            {clinics.map((clinic) => {
              const servicePicture = imageFrom(clinic.image) ?? sharedClinicPicture
              return (
              <li key={clinic.id} className="grid min-w-0">
                <article className="box-border flex min-w-0 flex-1 flex-col rounded-panel bg-coral-tint">
                  {servicePicture ? (
                    <div className="relative aspect-square w-full flex-shrink-0 overflow-hidden rounded-t-panel sm:aspect-[4/5]">
                      <Image src={servicePicture.src} alt={servicePicture.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 50vw" className="object-cover" />
                    </div>
                  ) : (
                    <div className="aspect-square w-full flex-shrink-0 overflow-hidden rounded-t-panel bg-image-placeholder sm:aspect-[4/5]" aria-hidden="true" />
                  )}
                  <div className="flex min-w-0 flex-1 flex-col gap-3 p-3 sm:p-5">
                    <h3 className="text-xl">
                      <Link href={`/services/${clinic.slug}`} className="block min-w-0 text-ink no-underline hover:underline">
                        {clinic.name}
                      </Link>
                    </h3>
                    <p className="text-sm font-semibold">{formatWhen(clinic)}</p>
                    <p>{clinic.summary}</p>
                    <ButtonLink href={`/services/${clinic.slug}`} className="mt-auto w-full max-w-full whitespace-normal bg-ink px-3 text-center text-canvas hover:bg-ink hover:text-canvas">Book a time slot</ButtonLink>
                  </div>
                </article>
              </li>
              )
            })}
          </ul>
        ) : (
          <>
            <p className="font-semibold">Bookings open soon</p>
            <p>When we open, you can book a time here for your pet.</p>
          </>
        )}
      </section>

      <section aria-labelledby="different" className="-mx-gutter grid gap-block rounded-t-[2.5rem] bg-blue-tint px-gutter py-section">
        <h2 id="different" className="text-3xl">What makes us different?</h2>
        <div className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
          <div className="grid justify-items-center gap-3">
            <div className="grid size-28 place-items-center rounded-full bg-canvas sm:size-32"><Dog aria-hidden="true" className="size-12" /></div>
            <p className="max-w-[18ch] font-semibold">Small, medium and large dogs</p>
          </div>
          <div className="grid justify-items-center gap-3">
            <div className="grid size-28 place-items-center rounded-full bg-canvas sm:size-32"><Cat aria-hidden="true" className="size-12" /></div>
            <p className="max-w-[18ch] font-semibold">Long and short-haired cats</p>
          </div>
          <div className="grid justify-items-center gap-3">
            <div className="grid size-28 place-items-center rounded-full bg-canvas sm:size-32"><Heart aria-hidden="true" className="size-12" /></div>
            <p className="max-w-[18ch] font-semibold">Dog-free cat sessions</p>
          </div>
          <div className="grid justify-items-center gap-3">
            <div className="grid size-28 place-items-center rounded-full bg-canvas sm:size-32"><CalendarCheck aria-hidden="true" className="size-12" /></div>
            <p className="max-w-[18ch] font-semibold">Easy online booking</p>
          </div>
        </div>
      </section>
      {facts.pricingRule && (
        <Notice tone="warning" className="mt-8 w-full max-w-3xl justify-self-start bg-yellow">
          <p>{facts.pricingRule}</p>
        </Notice>
      )}
    </div>
  )
}
