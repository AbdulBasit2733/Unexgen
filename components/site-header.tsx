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
  ['Company', 'about'],
]
const items = nav.map(([name, id]) => ({ name, link: '/#' + id }))
function Brand() {
  return (
    <a className="wordmark relative z-20" href="/#home">
      <Image src="/logo-white-bg.png" width={46} height={46} alt="" />
      <span>
        Unexgen<small>Technology</small>
      </span>
    </a>
  )
}
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const quote = (
    <a
      className="cta nav-quote relative z-20"
      onClick={() => setOpen(false)}
      href="/#contact"
    >
      Request a quote <ArrowUpRight size={17} />
    </a>
  )
  return (
    <Navbar className="mast top-0">
      <NavBody className="min-h-[72px] max-w-[76rem] bg-brand">
        <Brand />
        <nav aria-label="Primary">
          <NavItems items={items} />
        </nav>
        {quote}
      </NavBody>
      <MobileNav className="bg-brand">
        <div
          className="w-full"
          onKeyDown={(e) => {
            if (open && e.key === 'Escape') {
              setOpen(false)
              document.getElementById('menu-toggle')?.focus()
            }
          }}
        >
          <MobileNavHeader className="gap-2">
            <Brand />
            {quote}
            <button
              className="grid size-11 place-items-center"
              id="menu-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls={open ? 'mobile-nav' : undefined}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </MobileNavHeader>
          <MobileNavMenu isOpen={open}>
            {items.map((item) => (
              <a
                key={item.link}
                href={item.link}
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
