import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { CalendarCheck, Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { formatINR, rooms } from '@/lib/residency'

type State = 'idle' | 'pending' | 'success' | 'error'

const toISO = (d: Date) => {
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

const selectClass =
  'border-input h-10 w-full rounded-md border bg-card px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50'

export function BookingForm({
  room,
  onRoomChange,
}: {
  room: string
  onRoomChange: (id: string) => void
}) {
  const [state, setState] = useState<State>('idle')
  const [today, setToday] = useState('')
  const [checkin, setCheckin] = useState('')
  const [checkout, setCheckout] = useState('')
  const [guests, setGuests] = useState(2)

  useEffect(() => {
    const now = new Date()
    setToday(toISO(now))
  }, [])

  const selected = rooms.find((r) => r.id === room) ?? rooms[1]
  const nights = useMemo(() => {
    if (!checkin || !checkout) return 0
    const diff = (new Date(checkout).getTime() - new Date(checkin).getTime()) / 86400000
    return diff > 0 ? Math.round(diff) : 0
  }, [checkin, checkout])
  const estimate = nights * selected.price
  const datesInvalid = Boolean(checkin && checkout && nights === 0)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'pending' || datesInvalid) return
    const body = new URLSearchParams()
    new FormData(event.currentTarget).forEach((v, k) => body.append(k, String(v)))
    setState('pending')
    try {
      const res = await fetch('/booking-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!res.ok) throw new Error('Submission failed')
      if (/\bdata-netlify\s*=/i.test(await res.text())) throw new Error('Form handling unavailable')
      setState('success')
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div role="status" className="rounded-xl border bg-card p-8 text-center shadow-sm">
        <CalendarCheck className="mx-auto size-12 text-accent" />
        <h3 className="mt-4 text-3xl font-semibold">Booking request received</h3>
        <p className="mt-3 text-muted-foreground">
          Thank you! Our front desk will call or email you shortly to confirm your{' '}
          {selected.name} for {nights} night{nights === 1 ? '' : 's'}.
        </p>
        <Button className="mt-6" variant="outline" onClick={() => setState('idle')}>
          Make another booking
        </Button>
      </div>
    )
  }

  return (
    <form
      name="booking"
      method="POST"
      action="/booking-form.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      onChange={() => state === 'error' && setState('idle')}
      className="rounded-xl border bg-card p-6 shadow-sm md:p-8"
    >
      <input type="hidden" name="form-name" value="booking" />
      <input type="hidden" name="nights" value={nights} />
      <input type="hidden" name="estimate" value={estimate ? formatINR(estimate) : ''} />
      <p hidden>
        <label>
          Leave empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <fieldset disabled={state === 'pending'} className="grid gap-5 sm:grid-cols-2">
        <legend className="sr-only">Booking details</legend>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="room">Room type</Label>
          <select
            id="room"
            name="room"
            className={selectClass}
            value={room}
            onChange={(e) => onRoomChange(e.target.value)}
          >
            {rooms.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} — {formatINR(r.price)} / night
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="checkin">Check-in</Label>
          <Input
            id="checkin"
            name="checkin"
            type="date"
            required
            min={today || undefined}
            value={checkin}
            onChange={(e) => setCheckin(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="checkout">Check-out</Label>
          <Input
            id="checkout"
            name="checkout"
            type="date"
            required
            min={checkin || today || undefined}
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
            aria-invalid={datesInvalid || undefined}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" autoComplete="name" required maxLength={100} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="guests">Guests</Label>
          <Input
            id="guests"
            name="guests"
            type="number"
            min={1}
            max={selected.guests}
            required
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required maxLength={254} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            pattern="[0-9+\s\-]{7,16}"
            title="Enter a valid phone number"
          />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="requests">Special requests (optional)</Label>
          <Textarea
            id="requests"
            name="requests"
            maxLength={1000}
            placeholder="Early check-in, airport pickup, extra bed…"
          />
        </div>

        <div className="flex flex-col gap-4 rounded-lg bg-muted p-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Estimated total</p>
            <p className="font-display text-3xl font-semibold">
              {nights ? formatINR(estimate) : '—'}
            </p>
            <p className="text-xs text-muted-foreground">
              {nights
                ? `${nights} night${nights === 1 ? '' : 's'} × ${formatINR(selected.price)} · pay at the property`
                : datesInvalid
                  ? 'Check-out must be after check-in'
                  : 'Choose your dates to see the price'}
            </p>
          </div>
          <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            {state === 'pending' ? (
              <>
                <Loader2 className="animate-spin" /> Sending…
              </>
            ) : (
              'Request booking'
            )}
          </Button>
        </div>
      </fieldset>

      {state === 'error' && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          Your booking could not be sent. Your details are still here — please try again, or call
          us directly.
        </p>
      )}
    </form>
  )
}
