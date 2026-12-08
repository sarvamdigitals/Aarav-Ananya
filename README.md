# Royal Wedding Invitation

A responsive, single-page Indian wedding invitation demo built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build for deployment

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Customize the invitation

Edit `src/data/weddingData.js` to change:
- Bride and groom names
- Wedding date and countdown date
- Venue, address and Google Maps link
- Event names, dates, times and locations
- Gallery image URLs

The RSVP form currently prepares a WhatsApp message using the visitor's device. It does not store responses in a database. For saved RSVP submissions, connect a backend or form service.

## Notes

- Demo names and dates are fictional placeholders. Replace them before sharing with a client.
- Images are loaded from Unsplash and require an internet connection.
- The music control is a visual placeholder; add a licensed audio file and playback logic if background music is required.
