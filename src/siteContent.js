export const hotel = {
  name: 'The Heritage Marriage Hall & Hotel',
  shortName: 'The Heritage',
  businessLine: 'MARRIAGE HALL & HOTEL',
  phone: {
    display: '+91 89603 06353',
    tel: '+918960306353',
    whatsapp: '918960306353',
  },
  address: {
    short: 'Sanjarpur, Azamgarh',
    full: 'Sanjarpur, Khand Wari, Azamgarh, Uttar Pradesh, India 223227',
  },
  rating: {
    score: '4.8 / 5',
    reviewCount: 23,
    source: 'Google Hotels listing',
  },
  demoNotice: 'Unofficial demo website',
  imageryNotice: 'Illustrative imagery',
}

export const photos = {
  exterior: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=82',
  hero: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2200&q=85',
  room: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=82',
  roomDetail: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=82',
  wedding: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
  hall: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=82',
  celebration: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=82',
  detail: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=82',
}

export const galleryCategories = [
  'All moments',
  'Hotel Exterior',
  'Rooms',
  'Marriage Hall',
  'Wedding Decorations',
  'Events',
]

export const galleryItems = [
  { title: 'A grand arrival', category: 'Hotel Exterior', image: photos.exterior, shape: 'portrait' },
  { title: 'A place to settle in', category: 'Rooms', image: photos.room, shape: 'landscape' },
  { title: 'The celebration begins', category: 'Marriage Hall', image: photos.hall, shape: 'square' },
  { title: 'Every detail, considered', category: 'Wedding Decorations', image: photos.wedding, shape: 'landscape' },
  { title: 'Gathered together', category: 'Events', image: photos.celebration, shape: 'portrait' },
  { title: 'A quiet moment', category: 'Rooms', image: photos.detail, shape: 'square' },
]
