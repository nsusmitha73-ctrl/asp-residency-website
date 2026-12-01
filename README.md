# ASP Residency

The website for ASP Residency, a boutique stay. It is a single scrolling page that introduces the property, showcases the rooms, and lets guests send an online booking request.

## Features

- **Scrolling experience**: smooth anchor scrolling, a scroll progress bar, a header that turns solid on scroll, a parallax hero and dining band, fade-in sections, and a swipeable room carousel that snaps into place.
- **Online booking**: guests choose a room, dates, guest count and contact details, and see a live price estimate. Requests go to Netlify Forms, and staff confirm them by phone or email.
- **Rooms, amenities, dining, reviews and contact** sections.

## Tech

TanStack Start (React 19), Tailwind CSS 4, shadcn/ui components, lucide icons, Netlify Forms, and the Netlify Image CDN for optimized images.

## Running locally

```bash
pnpm install
netlify dev --port 8889
```

Use `netlify dev` instead of plain Vite so that form handling and the image CDN work locally.

## Managing bookings

Booking requests appear in the Netlify dashboard under **Forms → booking**. To get an email for each new booking, add a notification under Forms → Submission notifications.

## Editing content

Room names, prices, amenities, reviews and contact details are all in `src/lib/residency.ts`. Images are in `public/img/`.

## Possible next steps

- Live availability and double-booking prevention (Netlify Database)
- Online payment or deposit (e.g. Stripe)
- Staff dashboard to confirm or decline requests
- Real address, map embed and photos of the property
