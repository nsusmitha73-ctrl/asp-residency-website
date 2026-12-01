import { useCallback, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Car,
  ChevronDown,
  Clock,
  Coffee,
  Mail,
  MapPin,
  Menu,
  Phone,
  Plane,
  Sparkles,
  Star,
  Users,
  Wifi,
  X,
} from 'lucide-react'

import { BookingForm } from '@/components/BookingForm'
import { useReveal, useScrollY } from '@/components/use-reveal'
import { Button } from '@/components/ui/button'
import { amenities, contact, formatINR, img, rooms, testimonials } from '@/lib/residency'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/')({
  component: Home,
})

const nav = [
  { href: '#rooms', label: 'Rooms' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#dining', label: 'Dining' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

const amenityIcons = [Wifi, Coffee, Car, Clock, Sparkles, Plane]

function Home() {
  const [room, setRoom] = useState('deluxe')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)
  const heroImgRef = useRef<HTMLImageElement>(null)
  const diningImgRef = useRef<HTMLImageElement>(null)
  const roomRow = useRef<HTMLDivElement>(null)

  useReveal()
  useScrollY(
    useCallback((y: number) => {
      setScrolled(y > 40)
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`
      if (heroImgRef.current) heroImgRef.current.style.transform = `translateY(${y * 0.35}px) scale(1.08)`
      const d = diningImgRef.current
      if (d) {
        const rect = d.parentElement!.getBoundingClientRect()
        d.style.transform = `translateY(${(rect.top - window.innerHeight / 2) * -0.12}px) scale(1.15)`
      }
    }, []),
  )

  const bookRoom = (id: string) => {
    setRoom(id)
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollRooms = (dir: 1 | -1) => {
    const row = roomRow.current
    if (row) row.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      {/* Scroll progress */}
      <div
        ref={progressRef}
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left scale-x-0 bg-accent"
        aria-hidden
      />

      {/* Header */}
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled || menuOpen
            ? 'bg-background/95 text-foreground shadow-sm backdrop-blur'
            : 'bg-transparent text-white',
        )}
      >
        <div className="mx-auto flex h-16 max-w-content items-center justify-between px-5 md:h-20">
          <a href="#top" className="font-display text-2xl font-bold tracking-wide md:text-3xl">
            ASP <span className="font-medium italic">Residency</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="opacity-85 transition hover:opacity-100">
                {n.label}
              </a>
            ))}
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="#book">Book now</a>
            </Button>
          </nav>
          <button
            className="md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t px-5 pb-5 md:hidden">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-lg"
              >
                {n.label}
              </a>
            ))}
            <Button asChild className="mt-2 w-full bg-accent text-accent-foreground">
              <a href="#book" onClick={() => setMenuOpen(false)}>
                Book now
              </a>
            </Button>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative flex h-[100svh] min-h-[560px] items-end overflow-hidden">
        <img
          ref={heroImgRef}
          src={img('hero.png', 1920)}
          srcSet={`${img('hero.png', 960)} 960w, ${img('hero.png', 1600)} 1600w, ${img('hero.png', 2400)} 2400w`}
          sizes="100vw"
          alt="ASP Residency building at dusk with a reflecting pool"
          className="absolute inset-0 h-full w-full scale-[1.08] object-cover will-change-transform"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/40" />
        <div className="relative mx-auto w-full max-w-content px-5 pb-24 text-white md:pb-32">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-white/80">
            Boutique stay · Est. 2012
          </p>
          <h1 className="max-w-3xl text-5xl leading-[1.02] font-semibold md:text-7xl lg:text-8xl">
            Rest easy at <em className="font-medium">ASP Residency</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85 md:text-xl">
            Comfortable rooms, home-style breakfast and a front desk that never sleeps. Book your
            stay online in under two minutes.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="#book">Check availability</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/60 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white"
            >
              <a href="#rooms">View rooms</a>
            </Button>
          </div>
        </div>
        <a
          href="#intro"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-white/80"
          aria-label="Scroll down"
        >
          <ChevronDown className="size-8" />
        </a>
      </section>

      {/* Intro / stats */}
      <section id="intro" className="mx-auto max-w-content px-5 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Welcome</p>
            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">
              A calm, central place to stay — whether you're here for work, family or a weekend away.
            </h2>
          </div>
          <div className="reveal text-lg text-muted-foreground [transition-delay:120ms]">
            <p>
              ASP Residency has 32 thoughtfully kept rooms just minutes from the city centre. Every
              stay includes breakfast, fast Wi-Fi and free parking, with friendly staff ready to
              help with anything from taxis to temple timings.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4 text-foreground">
              {[
                ['32', 'Rooms'],
                ['4.8★', 'Guest rating'],
                ['24/7', 'Front desk'],
              ].map(([v, l]) => (
                <div key={l} className="border-l-2 border-accent pl-4">
                  <dt className="font-display text-4xl font-semibold">{v}</dt>
                  <dd className="text-sm text-muted-foreground">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Rooms — horizontal snap scroll */}
      <section id="rooms" className="bg-primary py-20 text-primary-foreground md:py-28">
        <div className="mx-auto max-w-content px-5">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                Rooms & suites
              </p>
              <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Find your room</h2>
            </div>
            <div className="flex gap-2">
              <Button
                size="icon-lg"
                variant="outline"
                className="rounded-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                onClick={() => scrollRooms(-1)}
                aria-label="Previous rooms"
              >
                <ArrowLeft />
              </Button>
              <Button
                size="icon-lg"
                variant="outline"
                className="rounded-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                onClick={() => scrollRooms(1)}
                aria-label="Next rooms"
              >
                <ArrowRight />
              </Button>
            </div>
          </div>
        </div>
        <div
          ref={roomRow}
          className="snap-row mt-10 flex gap-6 overflow-x-auto scroll-smooth px-5 pb-4 md:px-[max(1.25rem,calc((100vw-var(--content-width))/2+1.25rem))]"
        >
          {rooms.map((r) => (
            <article
              key={r.id}
              className="reveal group flex w-[85vw] shrink-0 flex-col overflow-hidden rounded-xl bg-card text-card-foreground sm:w-[26rem]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={img(r.image, 800)}
                  alt={`${r.name} room`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-3xl font-semibold">{r.name}</h3>
                  <p className="whitespace-nowrap">
                    <span className="text-xl font-bold">{formatINR(r.price)}</span>
                    <span className="text-sm text-muted-foreground"> /night</span>
                  </p>
                </div>
                <p className="mt-2 text-muted-foreground">{r.tagline}</p>
                <div className="mt-4 flex gap-5 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Users className="size-4" /> Up to {r.guests}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BedDouble className="size-4" /> {r.size}
                  </span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {r.features.map((f) => (
                    <li key={f} className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                      {f}
                    </li>
                  ))}
                </ul>
                <Button className="mt-6 w-full" onClick={() => bookRoom(r.id)}>
                  Book this room
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className="mx-auto max-w-content px-5 py-20 md:py-28">
        <div className="reveal max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Amenities</p>
          <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Everything included</h2>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((a, i) => {
            const Icon = amenityIcons[i]
            return (
              <div
                key={a.title}
                className="reveal bg-card p-8"
                style={{ transitionDelay: `${(i % 3) * 100}ms` }}
              >
                <Icon className="size-7 text-accent" />
                <h3 className="mt-4 text-2xl font-semibold">{a.title}</h3>
                <p className="mt-2 text-muted-foreground">{a.text}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Dining — parallax band */}
      <section id="dining" className="relative overflow-hidden py-32 text-white md:py-44">
        <img
          ref={diningImgRef}
          src={img('dining.png', 1920)}
          alt="Breakfast spread with filter coffee on the veranda"
          loading="lazy"
          className="absolute inset-0 h-full w-full scale-[1.15] object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
        <div className="reveal relative mx-auto max-w-content px-5">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80">Dining</p>
          <h2 className="mt-3 max-w-xl text-4xl font-semibold md:text-6xl">
            Mornings start with filter coffee
          </h2>
          <p className="mt-5 max-w-md text-lg text-white/85">
            Freshly made idli, dosa, pongal and continental favourites, served on the veranda from
            7 to 10:30 AM — included with every stay.
          </p>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-content px-5">
          <div className="reveal text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Reviews</p>
            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">What our guests say</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className="reveal rounded-xl bg-card p-7 shadow-sm"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 font-display text-xl leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-muted-foreground"> · {t.from}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="mx-auto max-w-content px-5 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              Online booking
            </p>
            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Book your stay</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Pick your room and dates, and send your request. Our team confirms every booking
              personally by phone or email — no advance payment needed, you pay at check-in.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Clock className="size-5 text-accent" /> Check-in {contact.checkIn} · Check-out{' '}
                {contact.checkOut}
              </li>
              <li className="flex items-center gap-3">
                <Sparkles className="size-5 text-accent" /> Free cancellation up to 24 hours before
                arrival
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-5 text-accent" /> Prefer to call?{' '}
                <a className="font-semibold underline" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
                  {contact.phone}
                </a>
              </li>
            </ul>
          </div>
          <div className="reveal [transition-delay:120ms]">
            <BookingForm room={room} onRoomChange={setRoom} />
          </div>
        </div>
      </section>

      {/* Contact / footer */}
      <footer id="contact" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-content gap-10 px-5 py-16 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-bold">
              ASP <span className="font-medium italic">Residency</span>
            </p>
            <p className="mt-3 text-primary-foreground/75">
              Comfortable rooms and warm hospitality, close to everything.
            </p>
          </div>
          <div className="space-y-3 text-primary-foreground/85">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0" /> {contact.address}
            </p>
            <p className="flex items-center gap-3">
              <Phone className="size-5" />
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="size-5" />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </div>
          <div className="md:text-right">
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="#book">Book your stay</a>
            </Button>
            <a href="#top" className="mt-4 block text-sm text-primary-foreground/70 hover:underline">
              Back to top ↑
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} ASP Residency. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
