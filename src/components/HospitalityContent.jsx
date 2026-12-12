import { useEffect, useMemo, useState } from 'react';
import { createRouteHash } from '../utils/routes';
import { hospitalityServices } from '../data/travelData';
import ImageCarousel from './ImageCarousel';

const dateOffset = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

function PageHeading({ eyebrow, title, description, backHref, backLabel }) {
  return (
    <div className="module-page-heading">
      {backHref && <a className="back-link" href={backHref}><span aria-hidden="true">←</span> {backLabel}</a>}
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="module-page-description">{description}</p>}
    </div>
  );
}

function PropertyCard({ hotel, index = 0 }) {
  return (
    <article className="property-card" style={{ '--card-index': Math.min(index, 10) }}>
      <a className="property-image" href={createRouteHash('hospitality', 'property', hotel.id)} aria-label={`View ${hotel.name} property details`}>
        <img src={hotel.image} alt={`${hotel.name}, ${hotel.city}`} loading="lazy" />
        <span className="property-type">{hotel.type}</span>
        <span className="property-rating"><span aria-hidden="true">★</span> {hotel.rating} <small>({hotel.reviews})</small></span>
        <span className="image-hover-caption">{hotel.description} · View stay details</span>
      </a>
      <div className="property-details">
        <div className="property-title-row">
          <div><h3><a href={createRouteHash('hospitality', 'property', hotel.id)}>{hotel.name}</a></h3><span>{hotel.city}, {hotel.region}</span></div>
          <span className="property-stars" aria-label={`${hotel.stars} star property`}>{'★'.repeat(hotel.stars)}</span>
        </div>
        <p className="property-description">{hotel.description}</p>
        <div className="amenity-list">{hotel.amenities.slice(0, 3).map((amenity) => <span key={amenity}>{amenity}</span>)}</div>
        <div className="property-booking-row">
          <div><strong>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(hotel.price)}</strong><span> / night</span></div>
          <a className="property-view-link" href={createRouteHash('hospitality', 'property', hotel.id)}>View stay <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </article>
  );
}

function HospitalityOverview({ hotels }) {
  const featuredHotels = hotels.slice(0, 3);
  const staySlides = hotels.slice(0, 4).map((hotel) => ({
    eyebrow: hotel.type.toUpperCase(),
    title: hotel.name,
    description: hotel.description,
    image: hotel.image,
    alt: `${hotel.name}, a ${hotel.type.toLowerCase()} in ${hotel.city}`,
    location: `${hotel.city.toUpperCase()} · ${hotel.region.toUpperCase()}`,
    action: 'Explore this stay',
    href: createRouteHash('hospitality', 'property', hotel.id),
  }));
  return (
    <div className="page-enter">
      <ImageCarousel slides={staySlides} label="Featured Indian stays" />

      <section className="overview-block hospitality-overview-block">
        <div className="overview-block-heading"><div><p className="eyebrow">A THOUGHTFUL PLACE TO LAND</p><h2>Stay somewhere with a story</h2></div><a className="text-link" href={createRouteHash('hospitality', 'properties')}>Browse properties <span aria-hidden="true">↗</span></a></div>
        <div className="property-grid overview-property-grid">{featuredHotels.map((hotel, index) => <PropertyCard hotel={hotel} index={index} key={hotel.id} />)}</div>
      </section>

      <section className="overview-feature-grid hospitality-feature-grid">
        <a className="overview-feature-card" href={createRouteHash('hospitality', 'services')}>
          <span className="overview-feature-symbol" aria-hidden="true">✧</span><span className="overview-feature-content"><span className="eyebrow">BEYOND THE ROOM</span><strong>Thoughtful guest services</strong><span>Transfers, accessibility, concierge, housekeeping and more.</span><span className="overview-feature-cta">Explore services <span aria-hidden="true">↗</span></span></span>
        </a>
        <a className="overview-feature-card" href={createRouteHash('hospitality', 'dining')}>
          <span className="overview-feature-symbol" aria-hidden="true">♨</span><span className="overview-feature-content"><span className="eyebrow">REST · TASTE · RECHARGE</span><strong>Dining & wellness</strong><span>Local kitchens, dietary needs, yoga and restorative stays.</span><span className="overview-feature-cta">Explore the guide <span aria-hidden="true">↗</span></span></span>
        </a>
        <a className="overview-feature-card" href={createRouteHash('hospitality', 'requests')}>
          <span className="overview-feature-symbol" aria-hidden="true">♡</span><span className="overview-feature-content"><span className="eyebrow">YOUR TRIP, KEPT TOGETHER</span><strong>Stay requests</strong><span>Keep track of stay and service requests for this visit.</span><span className="overview-feature-cta">View your requests <span aria-hidden="true">↗</span></span></span>
        </a>
      </section>
      <footer className="page-footer"><span>Hospitality starts with feeling welcome.</span><span>Sample listings only · Verify rates, services and policies with each property.</span></footer>
    </div>
  );
}

function PropertyDirectory({ hotels, allHotels, search }) {
  const [city, setCity] = useState('All destinations');
  const [propertyType, setPropertyType] = useState('All stay types');
  const [sortBy, setSortBy] = useState('recommended');
  const [checkIn, setCheckIn] = useState(dateOffset(14));
  const [checkOut, setCheckOut] = useState(dateOffset(17));
  const [guests, setGuests] = useState('2');
  const cities = useMemo(() => [...new Set(allHotels.map((hotel) => hotel.city))].sort(), [allHotels]);
  const stayTypes = useMemo(() => [...new Set(allHotels.map((hotel) => hotel.type))].sort(), [allHotels]);

  const matchingProperties = hotels.filter((hotel) =>
    (city === 'All destinations' || hotel.city === city) &&
    (propertyType === 'All stay types' || hotel.type === propertyType),
  );
  const visibleProperties = [...matchingProperties].sort((first, second) => {
    if (sortBy === 'price-low') return first.price - second.price;
    if (sortBy === 'price-high') return second.price - first.price;
    if (sortBy === 'rating') return Number(second.rating) - Number(first.rating);
    return 0;
  });

  return (
    <div className="page-enter">
      <PageHeading eyebrow="PLACES WITH A SENSE OF PLACE" title="Find your place in India" description="Compare a curated collection of palace hotels, thoughtful homestays, design-led city stays and restorative retreats." />
      <section className="property-search-panel">
        <div className="property-search-heading"><div><p className="eyebrow">YOUR STAY, YOUR PACE</p><h2>Shape your search</h2></div><span className="curated-label">CURATED PROPERTY PREVIEW</span></div>
        <form className="property-search-form" onSubmit={(event) => event.preventDefault()}>
          <label><span>Where to?</span><select aria-label="Filter by destination" value={city} onChange={(event) => setCity(event.target.value)}><option>All destinations</option>{cities.map((cityName) => <option key={cityName}>{cityName}</option>)}</select></label>
          <label><span>Check in</span><input aria-label="Check-in date" type="date" min={dateOffset(0)} value={checkIn} onChange={(event) => setCheckIn(event.target.value)} /></label>
          <label><span>Check out</span><input aria-label="Check-out date" type="date" min={checkIn} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} /></label>
          <label><span>Guests</span><select aria-label="Number of guests" value={guests} onChange={(event) => setGuests(event.target.value)}>{[1, 2, 3, 4, 5, 6].map((number) => <option key={number} value={String(number)}>{number} guest{number > 1 ? 's' : ''}</option>)}</select></label>
        </form>
      </section>
      <div className="property-results-heading"><div><p className="eyebrow">A GOOD PLACE TO LAND</p><h2>Stays worth slowing down for</h2><span>{visibleProperties.length} sample properties · {cities.length} destinations</span></div><label className="sort-control"><span>Sort by</span><select aria-label="Sort properties" value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option value="recommended">Recommended</option><option value="rating">Guest rating</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div>
      <div className="property-filters" aria-label="Filter properties by type">{['All stay types', ...stayTypes].map((type) => <button type="button" className={`filter-chip${propertyType === type ? ' is-selected' : ''}`} key={type} aria-pressed={propertyType === type} onClick={() => setPropertyType(type)}>{type}</button>)}</div>
      {visibleProperties.length ? <div className="property-grid directory-property-grid">{visibleProperties.map((hotel, index) => <PropertyCard hotel={hotel} index={index} key={hotel.id} />)}</div> : <div className="empty-search"><span aria-hidden="true">⌕</span><p>No properties match “{search || city}”.</p><span>Try another city or property name, or reset the filters.</span><button type="button" onClick={() => { setCity('All destinations'); setPropertyType('All stay types'); }}>Clear filters</button></div>}
      <p className="booking-note"><span aria-hidden="true">ⓘ</span> This is a sample property collection, not a complete hotel inventory. Prices and ratings are illustrative; all requests require direct property confirmation.</p>
    </div>
  );
}

function PropertyDetail({ hotel, onCreateBookingRequest, onNavigate }) {
  const [isRequestOpen, setIsRequestOpen] = useState(false);
  const [checkIn, setCheckIn] = useState(dateOffset(14));
  const [checkOut, setCheckOut] = useState(dateOffset(17));
  const [guests, setGuests] = useState('2');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!isRequestOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsRequestOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRequestOpen]);

  if (!hotel) return <NotFound message="That property is not in this collection." href={createRouteHash('hospitality', 'properties')} />;

  const submitBookingRequest = (event) => {
    event.preventDefault();
    onCreateBookingRequest({
      hotel,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      checkIn,
      checkOut,
      guests,
      notes: notes.trim(),
    });
    setIsRequestOpen(false);
    onNavigate('hospitality', 'requests');
  };

  return (
    <div className="page-enter">
      <PageHeading eyebrow={`${hotel.type.toUpperCase()} · ${hotel.city.toUpperCase()}, ${hotel.region.toUpperCase()}`} title={hotel.name} description={hotel.description} backHref={createRouteHash('hospitality', 'properties')} backLabel="All properties" />
      <section className="property-detail-hero"><img src={hotel.image} alt={`${hotel.name} in ${hotel.city}`} /><div className="property-detail-hero-shade" /><div className="property-detail-hero-copy"><span className="property-type">{hotel.type}</span><h3>{hotel.city}, {hotel.region}</h3><span className="property-detail-rating">★ {hotel.rating} · {hotel.reviews} guest reviews</span></div></section>
      <div className="property-profile-grid">
        <div>
          <section className="detail-copy-block"><p className="eyebrow">THE PROPERTY</p><h3>A stay with a sense of place</h3><p>{hotel.description} This sample profile gives you a starting point for the questions that make a stay right for you. Please confirm exact facilities, room details and availability with the property.</p></section>
          <section className="detail-copy-block"><p className="eyebrow">AMENITIES & COMFORT</p><div className="amenity-directory">{hotel.amenities.map((amenity) => <span key={amenity}>✓ {amenity}</span>)}</div></section>
          <section className="detail-copy-block"><p className="eyebrow">A WELCOME IN YOUR LANGUAGE</p><h3>Languages listed for this stay</h3><div className="language-chips">{hotel.languages.map((language) => <span key={language}>{language}</span>)}</div></section>
        </div>
        <aside className="property-booking-card">
          <p className="eyebrow">STAY REQUEST</p>
          <h3>Plan a stay at {hotel.name}</h3>
          <p className="property-booking-rate"><strong>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(hotel.price)}</strong> <span>indicative / night</span></p>
          <div className="property-booking-fact"><span>Guest rating</span><strong>★ {hotel.rating}</strong></div>
          <div className="property-booking-fact"><span>Property type</span><strong>{hotel.type}</strong></div>
          <button type="button" className="property-request-button" onClick={() => setIsRequestOpen(true)}>Ask about availability <span aria-hidden="true">→</span></button>
          <p className="property-disclaimer">Your request is a draft only. No room is reserved and no payment is taken.</p>
        </aside>
      </div>
      {isRequestOpen && (
        <div className="booking-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsRequestOpen(false); }}>
          <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
            <button type="button" className="modal-close" aria-label="Close stay request" onClick={() => setIsRequestOpen(false)}>×</button>
            <p className="eyebrow">A REQUEST, NOT A CONFIRMED RESERVATION</p><h2 id="booking-modal-title">Ask about {hotel.name}</h2>
            <p className="modal-property-summary">{hotel.city}, {hotel.region} · from {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(hotel.price)} / night</p>
            <form className="booking-request-form" onSubmit={submitBookingRequest}>
              <label>Your name<input autoFocus autoComplete="name" required maxLength="100" value={guestName} onChange={(event) => setGuestName(event.target.value)} /></label>
              <label>Email address<input type="email" autoComplete="email" required maxLength="254" value={guestEmail} onChange={(event) => setGuestEmail(event.target.value)} /></label>
              <div className="booking-date-fields"><label>Check in<input type="date" min={dateOffset(0)} required value={checkIn} onChange={(event) => setCheckIn(event.target.value)} /></label><label>Check out<input type="date" min={checkIn} required value={checkOut} onChange={(event) => setCheckOut(event.target.value)} /></label></div>
              <label>Guests<select value={guests} onChange={(event) => setGuests(event.target.value)}>{[1, 2, 3, 4, 5, 6].map((number) => <option key={number} value={String(number)}>{number} guest{number > 1 ? 's' : ''}</option>)}</select></label>
              <label>Anything else the property should know?<textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows="2" maxLength="400" placeholder="Room preference, arrival time, or a question..." /></label>
              <button className="service-submit-button" type="submit">Save stay request <span aria-hidden="true">→</span></button>
            </form>
            <p className="modal-disclaimer">{guests} guest{guests === '1' ? '' : 's'} selected · No payment is taken. This demo does not contact the property or confirm availability.</p>
          </section>
        </div>
      )}
    </div>
  );
}

function GuestServicesPage({ allHotels, onCreateServiceRequest, onNotice }) {
  const [selectedService, setSelectedService] = useState(hospitalityServices[0].name);
  const [property, setProperty] = useState(allHotels[0]?.name || '');
  const [notes, setNotes] = useState('');

  const submitServiceRequest = (event) => {
    event.preventDefault();
    onCreateServiceRequest({ service: selectedService, property, notes: notes.trim() });
    setNotes('');
  };

  return (
    <div className="page-enter">
      <PageHeading eyebrow="MORE THAN A ROOM KEY" title="Guest services, thoughtfully arranged" description="Small details make a stay feel personal. Explore the support to ask about, then prepare a request for your chosen property." />
      <div className="service-grid services-page-grid">
        {hospitalityServices.map((service, index) => (
          <button className="service-card service-page-card" type="button" key={service.name} style={{ '--card-index': index }} onClick={() => { setSelectedService(service.name); document.getElementById('service-request-form')?.scrollIntoView({ behavior: 'smooth' }); }}>
            <span className="service-icon" aria-hidden="true">{service.icon}</span><span className="service-card-copy"><strong>{service.name}</strong><span>{service.detail}</span></span><span className="service-card-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <section className="service-request-section service-request-page">
        <div className="service-request-copy"><p className="eyebrow">A PERSONAL TOUCH</p><h2>Tell your host what would help</h2><p>Requests are saved in this preview and are not sent to the property. Please contact the property directly to arrange services.</p><ul><li>Share only details needed to support your stay</li><li>Confirm cost, timing and availability with the host</li><li>For urgent needs, contact the property directly</li></ul></div>
        <form className="service-request-form" id="service-request-form" onSubmit={submitServiceRequest}>
          <label>Service to request<select value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>{hospitalityServices.map((service) => <option key={service.name}>{service.name}</option>)}</select></label>
          <label>Property<select value={property} onChange={(event) => setProperty(event.target.value)}>{allHotels.map((hotel) => <option key={hotel.id}>{hotel.name}</option>)}</select></label>
          <label>Notes for the host<textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Share a preference or accessibility detail..." rows="3" maxLength="400" /></label>
          <button className="service-submit-button" type="submit">Save service request <span aria-hidden="true">→</span></button>
        </form>
      </section>
      <button className="inline-text-button" type="button" onClick={() => onNotice('For a confirmed arrangement, contact the property directly using its official contact details.')}>How do confirmed requests work? <span aria-hidden="true">→</span></button>
    </div>
  );
}

function RequestsPage({ bookingRequests, serviceRequests }) {
  const requests = [
    ...bookingRequests.map((request) => ({ ...request, title: request.hotel.name, typeLabel: 'Stay enquiry', detail: `${request.checkIn} to ${request.checkOut} · ${request.guests} guest${request.guests === '1' ? '' : 's'}` })),
    ...serviceRequests.map((request) => ({ ...request, title: request.service, typeLabel: 'Guest service', detail: request.property })),
  ];

  return (
    <div className="page-enter">
      <PageHeading eyebrow="YOUR STAY, KEPT TOGETHER" title="Your hospitality requests" description="Review the stay enquiries and guest-service requests saved during this visit." />
      {requests.length ? (
        <div className="request-directory">{requests.map((request, index) => (
          <article className="request-directory-card" key={request.id} style={{ '--card-index': index }}>
            <div className="request-directory-icon" aria-hidden="true">{request.type === 'stay' ? '⌂' : '✧'}</div>
            <div className="request-directory-copy"><span className="eyebrow">{request.typeLabel} · {request.status}</span><h3>{request.title}</h3><p>{request.detail}</p>{request.notes && <p className="request-note">“{request.notes}”</p>}</div>
            {request.type === 'stay' && <a className="request-property-link" href={createRouteHash('hospitality', 'property', request.hotel.id)}>View property <span aria-hidden="true">→</span></a>}
          </article>
        ))}</div>
      ) : (
        <div className="requests-empty"><span aria-hidden="true">♡</span><h3>Your list is ready when you are</h3><p>Save a stay or guest-service request and it will appear here for this visit.</p><a className="primary-page-link" href={createRouteHash('hospitality', 'properties')}>Browse places to stay <span aria-hidden="true">→</span></a></div>
      )}
      <p className="booking-note"><span aria-hidden="true">ⓘ</span> Requests are kept in app memory for this visit only. They are not transmitted to a property and do not confirm a reservation.</p>
    </div>
  );
}

function DiningPage() {
  const experiences = [
    { icon: '♨', eyebrow: 'REGIONAL DINING', title: 'Find the flavours of the place', description: 'Ask about signature local dishes, seasonal ingredients, meal timings and dining options near your stay.' },
    { icon: '◉', eyebrow: 'DIETARY NEEDS', title: 'Share your needs before arrival', description: 'Tell your host about allergies and dietary preferences in advance, and confirm how meals are prepared.' },
    { icon: '✿', eyebrow: 'WELLNESS & SPA', title: 'Restore at your own pace', description: 'Explore yoga, Ayurveda, spa and restorative programmes. Confirm practitioner credentials, inclusions and costs.' },
    { icon: '☼', eyebrow: 'SLEEP & COMFORT', title: 'Settle in well', description: 'Ask about quiet rooms, bedding, air conditioning, lifts, family facilities and accessibility.' },
    { icon: '♧', eyebrow: 'ROOM SERVICE', title: 'Make the most of your stay', description: 'Check room-service hours, in-room dining options and available local experiences directly with the property.' },
    { icon: '⌂', eyebrow: 'LOCAL WELCOME', title: 'Learn the local customs', description: 'A host can explain local etiquette and help you approach religious or cultural sites respectfully.' },
  ];
  return <div className="page-enter"><PageHeading eyebrow="REST · TASTE · RECHARGE" title="Dining & wellness" description="Make room for the rituals and comforts that help you feel at home. Services vary by property; confirm details before arrival." /><div className="dining-page-grid">{experiences.map((item, index) => <article className="dining-page-card" key={item.eyebrow} style={{ '--card-index': index }}><span aria-hidden="true">{item.icon}</span><p className="eyebrow">{item.eyebrow}</p><h3>{item.title}</h3><p>{item.description}</p></article>)}</div><a className="primary-page-link dining-service-link" href={createRouteHash('hospitality', 'services')}>Prepare a guest-service request <span aria-hidden="true">→</span></a></div>;
}

function NotFound({ message, href }) {
  return <div className="page-enter"><div className="empty-search"><p>{message}</p><a className="primary-page-link" href={href}>Return to the guide <span aria-hidden="true">→</span></a></div></div>;
}

function HospitalityContent({ page, detailId, hotels, allHotels, search, bookingRequests, serviceRequests, onCreateBookingRequest, onCreateServiceRequest, onNotice, onNavigate }) {
  const selectedHotel = allHotels.find((hotel) => hotel.id === detailId);

  switch (page) {
    case 'overview':
      return <HospitalityOverview hotels={allHotels} />;
    case 'properties':
      return <PropertyDirectory hotels={hotels} allHotels={allHotels} search={search} />;
    case 'property':
      return <PropertyDetail hotel={selectedHotel} onCreateBookingRequest={onCreateBookingRequest} onNavigate={onNavigate} />;
    case 'services':
      return <GuestServicesPage allHotels={allHotels} onCreateServiceRequest={onCreateServiceRequest} onNotice={onNotice} />;
    case 'requests':
      return <RequestsPage bookingRequests={bookingRequests} serviceRequests={serviceRequests} />;
    case 'dining':
      return <DiningPage />;
    default:
      return <NotFound message="We couldn't find that hospitality page." href={createRouteHash('hospitality', 'overview')} />;
  }
}

export default HospitalityContent;
