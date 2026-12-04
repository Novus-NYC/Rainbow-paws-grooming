"use client"

import "./home-gallery.css"
import Image from "next/image"
import Link from "next/link"
import type { CSSProperties } from "react"
import { CarouselControls } from "@/lib/components/carousel/carousel-controls"
import { primaryActions } from "@/lib/data/business"
import { homepageGalleryItems } from "@/lib/data/gallery"
import { useCarousel } from "@/lib/hooks/use-carousel"

const galleryColors = ["var(--r1)", "var(--r3)", "var(--r5)", "var(--r7)", "var(--r2)"] as const

export function HomeGallery() {
  const { page, pageCount, goTo, trackProps } = useCarousel(homepageGalleryItems.length)

  return (
    <section
      className="home-gallery"
      id="gallery"
      aria-labelledby="home-gallery-title"
    >
      <div className="home-gallery__inner">
        <header className="home-gallery__heading">
          <div>
            <p className="section-note">Recent work</p>
            <h2 id="home-gallery-title">Fresh from the studio</h2>
          </div>
          <Link className="home-gallery__button" href={primaryActions.gallery.href}>
            See the Full Gallery
          </Link>
        </header>

        <div
          className="home-gallery__carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Gallery photos"
        >
          <ul className="home-gallery__track" {...trackProps}>
            {homepageGalleryItems.map((item, index) => (
              <li
                className="home-gallery__card"
                key={item.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${homepageGalleryItems.length}: ${item.title}`}
              >
                <div
                  className="home-gallery__photo"
                  style={{ "--card-accent": galleryColors[index % galleryColors.length] } as CSSProperties}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 86vw, 340px"
                    loading="lazy"
                  />
                  {item.comparison && (
                    <>
                      <span className="home-gallery__photo-tag home-gallery__photo-tag--before" aria-hidden="true">
                        Before
                      </span>
                      <span className="home-gallery__photo-tag home-gallery__photo-tag--after" aria-hidden="true">
                        After
                      </span>
                    </>
                  )}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>

          {pageCount > 1 && (
            <CarouselControls
              className="home-gallery__controls"
              label="gallery photos"
              page={page}
              pageCount={pageCount}
              goTo={goTo}
            />
          )}
        </div>
      </div>
    </section>
  )
}
