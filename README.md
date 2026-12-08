# Northstar Fitness Club

A responsive TypeScript fitness-club website built with React, Vite, and a NestJS API.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Run locally

From the project directory:

```bash
npm install
npm run dev
```

The frontend runs at [http://localhost:5173](http://localhost:5173) and the NestJS API at [http://localhost:3001/api](http://localhost:3001/api). The root dev command starts both.

## Build

```bash
npm run build
npm start
```

`npm start` starts the compiled API; serve the frontend build in `frontend/dist` with your preferred static host.

## Features

- Separate About, Programs, Trainers, Membership, and Contact pages with shared navigation and footer.
- Responsive layouts, accessible mobile navigation, reduced-motion support, scroll reveals, and back-to-top control.
- Interactive pricing toggle, trainer profiles, testimonial carousel, FAQ accordion, and photo lightbox.
- Contact form with browser and API-side validation; membership choices can prefill the inquiry topic.
- NestJS API endpoints: `GET /api/health`, `GET /api/plans`, and `POST /api/contact`.

The contact API is a demonstration: it validates submissions but does not email or persist them. Gym address, schedule, pricing, and contact details are sample business content. Photography is delivered from Unsplash and requires an internet connection.
