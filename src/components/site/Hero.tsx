// The home-page opening: a full-width photo with a centred cream booking card over it.
import Image from 'next/image'
import type { ReactNode } from 'react'

type HeroProps = {
  title: string
  text?: string | null
  actions?: ReactNode
  image?: { src: string; alt: string; width: number; height: number } | null
}

export function Hero({ title, text, actions, image }: HeroProps) {
  return (
    <section className="relative -mx-gutter -mt-28 h-[540px] overflow-hidden rounded-b-panel lg:h-[600px]">
      {image && (
        <div className="absolute inset-0 bg-image-placeholder">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="absolute inset-x-5 bottom-6 grid justify-items-center rounded-panel bg-canvas px-5 py-7 text-center sm:inset-x-auto sm:bottom-8 sm:left-1/2 sm:w-[min(32rem,calc(100%-3rem))] sm:-translate-x-1/2 sm:px-10 sm:py-8 lg:bottom-10">
        <h1 className="text-4xl">{title}</h1>
        {text && <p className="mt-3 max-w-[42ch] text-lg">{text}</p>}
        {actions && <div className="mt-5 flex justify-center">{actions}</div>}
      </div>
    </section>
  )
}
