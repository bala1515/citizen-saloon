import RevealHeading from './RevealHeading'
import React from 'react'
import studioInterior from '../assets/salon-cinematic.png'
import lookCitizenHubWall from '../assets/gallery/look-citizen-hub-wall.jpg'
import lookBlowdryStyling from '../assets/gallery/look-blowdry-styling.jpg'
import lookBeardDetailing from '../assets/gallery/look-beard-detailing.jpg'
import lookMirrorGrooming from '../assets/gallery/look-mirror-grooming.jpg'
import lookHairWash from '../assets/gallery/look-hair-wash.jpg'
import lookSalonMirror from '../assets/gallery/look-salon-mirror.jpg'
import { salon } from '../data/salonContent'

const salonLooks = [
  {
    src: lookCitizenHubWall,
    width: 770,
    height: 1024,
    number: '01',
    tag: 'THE STUDIO',
    badge: 'CITIZEN HUB ↗',
    title: 'Signature studio, Sivakasi.',
    alt: 'Illuminated Citizen Hub circular logo and metal sign on wooden slat wall',
  },
  {
    src: lookBlowdryStyling,
    width: 768,
    height: 1024,
    number: '02',
    tag: 'HAIR STYLING',
    badge: 'THE FINISH ↗',
    title: 'Blow-dry & finish.',
    alt: 'Citizen Hub stylist blow-drying and styling a client in the salon chair',
  },
  {
    src: lookBeardDetailing,
    width: 768,
    height: 1024,
    number: '03',
    tag: 'BEARD CRAFT',
    badge: 'PRECISION ✳',
    title: 'Precision beard detailing.',
    alt: 'Stylist detailing a beard with trimmer and comb at Citizen Hub',
  },
  {
    src: lookMirrorGrooming,
    width: 768,
    height: 1024,
    number: '04',
    tag: 'THE DETAILS',
    badge: 'THE DETAILS ↗',
    title: 'Small details. Big difference.',
    alt: 'Mirror reflection of a Citizen Hub stylist carefully shaping a client beard',
  },
  {
    src: lookHairWash,
    width: 768,
    height: 1024,
    number: '05',
    tag: 'HAIR CARE',
    badge: 'THE CARE ✳',
    title: 'Relaxing hair wash & care.',
    alt: 'Stylist towel-drying hair at the Citizen Hub wash station',
  },
  {
    src: lookSalonMirror,
    width: 770,
    height: 1024,
    number: '06',
    tag: 'THE SPACE',
    badge: 'THE SPACE ↗',
    title: 'Calm space. Fresh energy.',
    alt: 'Citizen Hub emerald green interior with backlit arch mirror and floral ceiling',
  },
]

export function SectionLabel({ number, children }) {
  return <p className="section-label"><span>{number}</span>{children}</p>
}

export function StudioSection() {
  return <section className="studio-section section" id="studio" aria-labelledby="studio-heading">
    <figure className="studio-image depth-image"><img src={studioInterior} alt="Interior concept with leather barber chairs and warm timber finishes" loading="lazy" decoding="async" width="1672" height="941" /><figcaption>THE STUDIO MOOD <span>Interior concept</span></figcaption></figure>
    <div className="studio-copy"><SectionLabel number="03">Your neighbourhood salon</SectionLabel><RevealHeading id="studio-heading">Good company.<br />Even better <em>hair.</em></RevealHeading><p className="studio-lead">A fresh look, without the fuss.</p><p>A quick trim before work. A new colour you've been thinking about. Getting ready for a wedding. Whatever brings you in, let's find a look that feels like you.</p><p>Find us in Satchiyapuram, Sivakasi. Walk in, settle into the chair and tell us what you have in mind.</p><a className="text-link" href={salon.phoneUrl}>Talk to the salon <span aria-hidden="true">↗</span></a></div>
  </section>
}

export function TransformationGallery() {
  return (
    <section className="transformation-section section" id="transformations" aria-labelledby="transformation-heading">
      <div className="section-heading">
        <div>
          <SectionLabel number="02">Find your next look</SectionLabel>
          <RevealHeading id="transformation-heading">
            A little change.<br />
            <em>A whole new feeling.</em>
          </RevealHeading>
        </div>
        <p>
          Clean lines. Fresh texture. Your own style.<br />
          Bring a reference, and let&apos;s talk about your next look.
        </p>
      </div>
      <div className="salon-lookbook">
        {salonLooks.map(look => (
          <figure className="salon-look-card" key={look.number}>
            <div className="look-image depth-image">
              <span className="image-hover-label" aria-hidden="true">{look.badge}</span>
              <img
                src={look.src}
                alt={look.alt}
                loading="lazy"
                decoding="async"
                width={look.width}
                height={look.height}
              />
            </div>
            <figcaption>
              <span>{look.number} / {look.tag}</span>
              <h3>{look.title}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
