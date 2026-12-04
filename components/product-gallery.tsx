'use client'
import Image from 'next/image'
import { BentoGridItem } from './ui/bento-grid'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { type Product, quotePath } from '@/lib/catalogue'
export function ProductGallery({ product: p }: { product: Product }) {
  const [index, setIndex] = useState(0),
    photo = p.images[index],
    count = p.images.length
  return (
    <BentoGridItem
      className="product"
      header={
        <div className="product-photo">
          <Image
            src={'/images/' + photo.file}
            alt={photo.alt}
            fill
            sizes="(min-width:850px) 34vw, 100vw"
          />
          {count > 1 && (
            <div className="gallery-controls">
              <button
                aria-label={'Previous image of ' + p.title}
                onClick={() => setIndex((index + count - 1) % count)}
              >
                <ChevronLeft />
              </button>
              <span aria-live="polite">
                {index + 1} / {count}
              </span>
              <button
                aria-label={'Next image of ' + p.title}
                onClick={() => setIndex((index + 1) % count)}
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      }
      title={<h3>{p.title}</h3>}
      description={
        <>
          <p>{p.description}</p>
          <a className="textlink" href={quotePath(p.service, p.title)}>
            Enquire about product ↗
          </a>
        </>
      }
    />
  )
}
