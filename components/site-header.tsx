'use client'
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
} from './ui/resizable-navbar'
import Image from 'next/image'

const nav = [
  ['Services', 'services'],
  ['Products', 'products'],
  ['Calculators', 'calculators'],
  ['Testimonials', 'testimonials'],
  ['FAQ', 'faq'],
  ['Company', 'about'],
]

const items = nav.map(([name, id]) => ({ name, link: '/#' + id }))

function Brand() {
  return (
    <a className="wordmark relative z-20" href="/#home">
      <Image src="/logo-white-bg.png" width={42} height={42} alt="Unexgen Technology logo" />
      <span>
        Unexgen<small>Technology</small>
      </span>
    </a>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const quote = (extra = '') => (
    <a
      className={'cta nav-quote relative z-20 ' + extra}
      onClick={() => setOpen(false)}
      href="/#contact"
    >
      Request a quote <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  )

  return (
    <Navbar className="mast">
      <NavBody>
        <Brand />
        <nav aria-label="Primary">
          <NavItems items={items} />
        </nav>
        {quote()}
      </NavBody>
      <MobileNav>
        <div
          className="w-full"
          onKeyDown={(e) => {
            if (open && e.key === 'Escape') {
              setOpen(false)
              document.getElementById('menu-toggle')?.focus()
            }
          }}
        >
          <MobileNavHeader>
            <Brand />
            <div className="ml-auto flex items-center gap-2">
              {quote('max-[420px]:hidden')}
              <button
                type="button"
                className="grid size-11 place-items-center rounded-md text-background hover:bg-background/10"
                id="menu-toggle"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls={open ? 'mobile-nav' : undefined}
                onClick={() => setOpen(!open)}
              >
                {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              </button>
            </div>
          </MobileNavHeader>
          <MobileNavMenu isOpen={open}>
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="cta mb-1 justify-center min-[421px]:hidden"
            >
              Request a quote <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            {items.map((item) => (
              <a
                key={item.link}
                href={item.link}
                className="flex min-h-[44px] items-center rounded-md px-3 py-2 font-medium text-background hover:bg-background/10 hover:text-primary"
                onClick={() => setOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </MobileNavMenu>
        </div>
      </MobileNav>
    </Navbar>
  )
}
