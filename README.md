# Hospitality & Travel Management System

Saffron & Sage is a responsive India travel and hospitality discovery experience. Travel and Hospitality are separate workspaces, each with its own addressable module pages and detail pages. Use the **Switch to Hospitality / Switch to Travel** button to move between planning an India journey and arranging the stay. Browser back and forward navigation follow the current page.

## Travel workspace

- Browse individual destination profiles, a festival-image catalog with dedicated festival guides, food-experience pages, transport advice, and practical visitor guidance.
- Explore a separate, region- and tradition-filtered guide to prominent Hindu pilgrimage sites, temple cities and sacred landscapes.
- Browse regional food tours and specialities across North, South, East, West and Central India; filter by region and experience type.
- Find example hospitals by city, read emergency-care guidance and open each facility's official website.
- Explore a broad calendar of major Hindu festivals and other Indian cultural celebrations. Seasonal windows are indicative; many dates vary by lunar calendar and region.
- Search destinations, sacred sites, festivals, regional food, example hospitals and stays from any page; filter by category, open matching guides and use arrow keys to navigate suggestions.
- Explore the rotating, keyboard-accessible image stories, pause them by hovering or focusing, and open a full guide from each featured image.
- Save favorite destinations and use the INR currency converter.

## Hospitality workspace

- Open individual hospitality modules for properties, guest services, requests, and dining/wellness.
- Filter a sample property collection by destination and stay type, and sort by rating or price.
- Compare property descriptions, guest ratings, indicative rates, amenities, and languages.
- Prepare an unconfirmed stay request with guest contact details, dates, and notes.
- Prepare local guest-service requests for transfers, dining, wellness, housekeeping, accessibility, and concierge assistance.

## Account preview

Sign-in and sign-up pages are available from the top navigation. They provide frontend form validation and a local demo welcome flow only; there is no secure identity provider, account database, or password handling service connected.

## Important preview limitations

The project is a frontend prototype. It does not connect to hotel inventory, reservation/payment providers, identity systems, or live exchange-rate services. Requests remain in app memory for the current visit and are not sent to properties. The example property and hospital catalogs are not complete directories; verify current services and locations with official providers. Sacred-site and festival coverage is curated, not exhaustive; confirm access, dates, permits and local guidance before travelling. Currency rates are illustrative. Photography is loaded from Unsplash.

## Project structure

```text
src/
  components/
    AuthPage.jsx
    CurrencyConverter.jsx
    HospitalityContent.jsx
    ImageCarousel.jsx
    Sidebar.jsx
    TravelContent.jsx
  data/
    travelData.js
  App.jsx
  App.css
  App.test.jsx
  index.css
```

## Run locally

```bash
npm install
npm run dev
```

Vite serves the app at [http://localhost:3000](http://localhost:3000). `npm start` remains available as an alias for the existing start command.

## Validate

```bash
npm test -- --run
npm run build
```
