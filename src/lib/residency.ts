/** Static content for ASP Residency — rooms, amenities and contact details. */

export const img = (file: string, width: number) =>
  `/.netlify/images?url=/img/${file}&w=${width}&fm=webp&q=78`

export type Room = {
  id: string
  name: string
  tagline: string
  price: number
  guests: number
  size: string
  image: string
  features: string[]
}

export const rooms: Room[] = [
  {
    id: 'standard',
    name: 'Standard Twin',
    tagline: 'Bright, tidy and great value for short stays.',
    price: 2499,
    guests: 2,
    size: '220 sq ft',
    image: 'room-standard.png',
    features: ['Twin beds', 'Air conditioning', 'Free Wi-Fi', 'Work desk'],
  },
  {
    id: 'deluxe',
    name: 'Deluxe King',
    tagline: 'Our most-loved room with a garden-view window.',
    price: 3799,
    guests: 2,
    size: '300 sq ft',
    image: 'room-deluxe.png',
    features: ['King bed', 'Garden view', 'Smart TV', 'Rain shower'],
  },
  {
    id: 'suite',
    name: 'Family Suite',
    tagline: 'A separate lounge and room for the whole family.',
    price: 5999,
    guests: 4,
    size: '520 sq ft',
    image: 'room-suite.png',
    features: ['King + sofa bed', 'Lounge area', 'Mini fridge', 'Balcony'],
  },
]

export const amenities = [
  { title: 'Free Wi-Fi', text: 'Fast, reliable internet in every room and common area.' },
  { title: 'Breakfast included', text: 'Fresh South Indian and continental breakfast every morning.' },
  { title: 'Free parking', text: 'Secure covered parking for cars and two-wheelers.' },
  { title: '24/7 front desk', text: 'Early check-ins, late arrivals — someone is always here.' },
  { title: 'Housekeeping', text: 'Daily cleaning with fresh linen and toiletries.' },
  { title: 'Airport pickup', text: 'Arrange a pickup or drop with the front desk.' },
]

export const testimonials = [
  {
    quote: 'Spotless rooms, warm staff and the filter coffee at breakfast was the best I have had on a trip.',
    name: 'Priya R.',
    from: 'Bengaluru',
  },
  {
    quote: 'We booked the family suite for a wedding weekend. Plenty of space and the kids loved the balcony.',
    name: 'Arun & Meera',
    from: 'Chennai',
  },
  {
    quote: 'Booking online took two minutes and they called to confirm within the hour. Will stay again.',
    name: 'David K.',
    from: 'Hyderabad',
  },
]

export const contact = {
  phone: '+91 98765 43210',
  email: 'stay@aspresidency.com',
  address: 'ASP Residency, Main Road, near Central Bus Stand',
  checkIn: '12:00 PM',
  checkOut: '11:00 AM',
}

export const formatINR = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
