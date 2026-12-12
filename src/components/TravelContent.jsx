import { useState } from 'react';
import { createRouteHash } from '../utils/routes';
import {
  destinationGuides,
  destinations as allDestinations,
  festivals,
  foodExperiences,
  healthcareFacilities,
  otherCelebrations,
} from '../data/travelData';
import CurrencyConverter from './CurrencyConverter';
import ImageCarousel from './ImageCarousel';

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

function TravelOverview({ destinations, onNotice }) {
  const featuredFestival = festivals.find((festival) => festival.id === 'holi');
  const featuredFood = foodExperiences[0];
  const sacredPlaces = destinations.filter((destination) => destination.isSacred);
  const featuredSacredPlace = destinations.find((destination) => destination.id === 'varanasi');
  const slides = [
    { eyebrow: 'A JOURNEY LIKE NO OTHER', title: 'A thousand stories. One unforgettable India.', description: 'Find your own way into the heart of it all, from palace cities to quiet backwaters.', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1800&q=90', alt: 'The Taj Mahal reflected in the still water of its gardens', location: 'TAJ MAHAL · AGRA', action: 'Explore Agra', href: createRouteHash('travel', 'destination', 'agra') },
    { eyebrow: `${festivals.length} FESTIVAL & CULTURE GUIDES`, title: 'Follow the festival calendar.', description: 'Colour, harvest, devotion and local life, told through the celebrations of India.', image: featuredFestival?.image, alt: featuredFestival?.imageAlt, location: 'HOLI · ACROSS INDIA', action: 'Discover festivals', href: createRouteHash('travel', 'festival', 'holi') },
    { eyebrow: `${sacredPlaces.length} SACRED PLACES IN THIS GUIDE`, title: 'Follow India’s sacred routes.', description: 'Explore pilgrimage cities, temple towns and Himalayan shrines with useful regional context.', image: featuredSacredPlace?.image, alt: featuredSacredPlace?.imageAlt, imageCredit: featuredSacredPlace?.imageCredit, imageCreditUrl: featuredSacredPlace?.imageCreditUrl, location: 'VARANASI · UTTAR PRADESH', action: 'Explore sacred sites', href: createRouteHash('travel', 'sacred-sites') },
    { eyebrow: `${destinations.length} PLACES TO BEGIN`, title: 'Find your kind of India.', description: 'From Himalayan passes and heritage cities to palm-lined backwaters.', image: destinations.find((destination) => destination.id === 'kerala')?.image, alt: 'Lush green backwaters and palms in Kerala', location: 'KERALA · SOUTH INDIA', action: 'Explore Kerala', href: createRouteHash('travel', 'destination', 'kerala') },
    { eyebrow: 'TASTE THE REGION', title: 'Meet India at the table.', description: 'Small-group walks, home kitchens and market stories made for curious travellers.', image: featuredFood?.image, alt: 'A regional Indian meal served at a local table', location: 'JAIPUR · RAJASTHAN', action: 'Explore food stories', href: createRouteHash('travel', 'experience', featuredFood?.id) },
  ];
  const highlights = [
    { page: 'destinations', eyebrow: `${destinations.length} PLACES TO BEGIN`, title: 'Find your India', description: 'From Himalayan passes to palm-lined backwaters.', image: destinations[0]?.image },
    { page: 'festivals', eyebrow: `${festivals.length} FESTIVAL & CULTURE GUIDES`, title: 'Follow the festival calendar', description: 'Colour, harvest, devotion and local life.', image: featuredFestival?.image },
    { page: 'food', eyebrow: 'TASTE THE REGION', title: 'Meet India at the table', description: 'Small-group walks, home kitchens and market stories.', image: featuredFood?.image },
  ];

  return (
    <div className="page-enter">
      <ImageCarousel slides={slides} label="Featured India travel stories" />

      <div className="welcome-strip">
        <div className="welcome-icon" aria-hidden="true">✦</div>
        <p><strong>India is a feeling, not just a place.</strong> Let’s help you find yours.</p>
        <a href={createRouteHash('travel', 'guide')}>Start with a few local tips <span aria-hidden="true">→</span></a>
      </div>

      <div className="overview-feature-grid">
        {highlights.map((item, index) => (
          <a className="overview-feature-card" href={createRouteHash('travel', item.page)} key={item.page} style={{ '--card-index': index }}>
            <img src={item.image} alt="" loading="lazy" />
            <span className="overview-feature-shade" />
            <span className="overview-feature-content">
              <span className="eyebrow">{item.eyebrow}</span>
              <strong>{item.title}</strong>
              <span>{item.description}</span>
              <span className="overview-feature-cta">Explore this guide <span aria-hidden="true">↗</span></span>
            </span>
          </a>
        ))}
      </div>

      <section className="overview-block">
        <div className="overview-block-heading">
          <div><p className="eyebrow">A FEW PLACES TO START</p><h2>Which way will India take you?</h2></div>
          <a className="text-link" href={createRouteHash('travel', 'destinations')}>Browse all places <span aria-hidden="true">↗</span></a>
        </div>
        <div className="destination-grid overview-destination-grid">
          {destinations.slice(0, 3).map((destination, index) => (
            <DestinationCard
              destination={destination}
              key={destination.id}
              index={index}
            />
          ))}
        </div>
      </section>

      <section className="overview-season-card">
        <div className="overview-season-image">
          <img src={festivals.find((festival) => festival.id === 'diwali')?.image} alt="" loading="lazy" />
        </div>
        <div>
          <p className="eyebrow">A CALENDAR FULL OF COLOR</p>
          <h2>Come for a festival.<br /><em>Stay for the feeling.</em></h2>
          <p>Explore a year-round guide to seasonal festivals and cultural gatherings from many Indian communities.</p>
          <a className="text-link" href={createRouteHash('travel', 'festivals')}>Explore the festival guide <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="overview-extra-grid">
        <a className="overview-extra-card" href={createRouteHash('travel', 'transport')}>
          <span aria-hidden="true">↗</span><p className="eyebrow">ROUTES & CONNECTIONS</p>
          <h3>The journey between the moments</h3><span>Trains, flights, road trips and practical advice →</span>
        </a>
        <button className="overview-extra-card" type="button" onClick={() => onNotice('Travel gently: follow local guidance, use registered providers, and confirm current advisories before travel.')}>
          <span aria-hidden="true">⌖</span><p className="eyebrow">TRAVEL THOUGHTFULLY</p>
          <h3>Feel at home, wherever you go</h3><span>Etiquette, wellbeing and what to know before you go →</span>
        </button>
      </section>
      <footer className="page-footer"><span>Made with care for the curious traveller.</span><span>Dates, fares and travel conditions can change. Confirm with official sources.</span></footer>
    </div>
  );
}

function DestinationCard({ destination, index = 0, favorite, onToggleFavorite }) {
  return (
    <article className="destination-card detailable-card" style={{ '--card-index': Math.min(index, 10) }}>
      <a className="destination-image-link" href={createRouteHash('travel', 'destination', destination.id)} aria-label={`View ${destination.name} travel guide`}>
        <img src={destination.image} alt={destination.imageAlt || `${destination.name}, ${destination.region}`} loading="lazy" />
        <span className={`destination-tag ${destination.accent}`}>{destination.category}</span>
        {destination.rating && <span className="destination-rating"><span aria-hidden="true">★</span> {destination.rating}</span>}
        <span className="image-hover-caption">{destination.description} · View travel guide</span>
      </a>
      {destination.imageCredit && (
        <a className="image-attribution" href={destination.imageCreditUrl} target="_blank" rel="noreferrer">
          Photo: {destination.imageCredit}
        </a>
      )}
      {onToggleFavorite && (
        <button
          className={`favorite-button${favorite ? ' is-favorite' : ''}`}
          type="button"
          aria-label={`${favorite ? 'Remove' : 'Save'} ${destination.name} ${favorite ? 'from' : 'to'} favorites`}
          aria-pressed={favorite}
          onClick={() => onToggleFavorite(destination.id)}
        >{favorite ? '♥' : '♡'}</button>
      )}
      <div className="destination-info">
        <div className="destination-title-row">
          <div><h3><a href={createRouteHash('travel', 'destination', destination.id)}>{destination.name}</a></h3><span>{destination.region}{destination.siteType ? ` · ${destination.siteType}` : ''}</span></div>
          <span className="destination-days">{destination.days}</span>
        </div>
        <p>{destination.description}</p>
        <a className="card-more-link" href={createRouteHash('travel', 'destination', destination.id)}>Discover this place <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}

function DestinationDirectory({ destinations, search, favorites, onToggleFavorite }) {
  const [region, setRegion] = useState('All regions');
  const [interest, setInterest] = useState('All interests');
  const regions = [...new Set(allDestinations.map((destination) => destination.region))].sort();
  const interests = [...new Set(allDestinations.map((destination) => destination.category))].sort();
  const visibleDestinations = destinations.filter((destination) =>
    (region === 'All regions' || destination.region === region) &&
    (interest === 'All interests' || destination.category === interest),
  );
  return (
    <div className="page-enter">
      <PageHeading eyebrow="NORTH · SOUTH · EAST · WEST" title="Find your kind of India" description="Browse a growing guide to heritage cities, coastlines, mountain country, wellness retreats and local culture." />
      <div className="directory-filter-row">
        <label><span>Region</span><select aria-label="Filter destinations by region" value={region} onChange={(event) => setRegion(event.target.value)}><option>All regions</option>{regions.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span>Interest</span><select aria-label="Filter destinations by interest" value={interest} onChange={(event) => setInterest(event.target.value)}><option>All interests</option>{interests.map((item) => <option key={item}>{item}</option>)}</select></label>
        {(region !== 'All regions' || interest !== 'All interests') && <button type="button" className="filter-reset" onClick={() => { setRegion('All regions'); setInterest('All interests'); }}>Reset filters</button>}
      </div>
      <div className="directory-summary"><strong>{visibleDestinations.length}</strong><span>matching destinations</span><span className="directory-summary-divider" /><span>Curated highlights; not a complete gazetteer</span></div>
      {visibleDestinations.length ? (
        <div className="destination-grid directory-grid">
          {visibleDestinations.map((destination, index) => (
            <DestinationCard
              destination={destination}
              favorite={favorites.includes(destination.id)}
              index={index}
              key={destination.id}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : <div className="empty-search"><span aria-hidden="true">⌕</span><p>No destinations match “{search || region}”.</p><span>Try a different search, region or interest.</span><button type="button" onClick={() => { setRegion('All regions'); setInterest('All interests'); }}>Clear filters</button></div>}
    </div>
  );
}

function SacredSitesDirectory({ destinations, search }) {
  const [region, setRegion] = useState('All regions');
  const [tradition, setTradition] = useState('All traditions');
  const sacredPlaces = destinations.filter((destination) => destination.isSacred);
  const allSacredPlaces = allDestinations.filter((destination) => destination.isSacred);
  const regions = [...new Set(allSacredPlaces.map((destination) => destination.region))].sort();
  const traditions = [...new Set(allSacredPlaces.map((destination) => destination.siteType))].sort();
  const visiblePlaces = sacredPlaces.filter((destination) =>
    (region === 'All regions' || destination.region === region) &&
    (tradition === 'All traditions' || destination.siteType === tradition),
  );

  return (
    <div className="page-enter">
      <PageHeading eyebrow="PILGRIMAGE · TEMPLES · SACRED HERITAGE" title="Sacred sites across India" description="A curated guide to prominent Hindu pilgrimage cities, temple towns and sacred landscapes. This is a starting point, not a complete register of every sacred place." />
      <div className="travel-advisory"><span aria-hidden="true">ⓘ</span><p><strong>Plan with care:</strong> Temple access, dress expectations, photography rules, permits and opening dates vary. Check current guidance with official temple and local tourism sources before travelling.</p></div>
      <div className="directory-filter-row">
        <label><span>Region</span><select aria-label="Filter sacred sites by region" value={region} onChange={(event) => setRegion(event.target.value)}><option>All regions</option>{regions.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span>Tradition</span><select aria-label="Filter sacred sites by tradition" value={tradition} onChange={(event) => setTradition(event.target.value)}><option>All traditions</option>{traditions.map((item) => <option key={item}>{item}</option>)}</select></label>
        {(region !== 'All regions' || tradition !== 'All traditions') && <button type="button" className="filter-reset" onClick={() => { setRegion('All regions'); setTradition('All traditions'); }}>Reset filters</button>}
      </div>
      <div className="directory-summary"><strong>{visiblePlaces.length}</strong><span>sacred places in this guide</span><span className="directory-summary-divider" /><span>Across {regions.length} regions</span></div>
      {visiblePlaces.length ? (
        <div className="destination-grid directory-grid">
          {visiblePlaces.map((destination, index) => <DestinationCard destination={destination} index={index} key={destination.id} />)}
        </div>
      ) : <div className="empty-search"><span aria-hidden="true">⌕</span><p>No sacred sites match “{search || region}”.</p><span>Try a different region or search term.</span><button type="button" onClick={() => { setRegion('All regions'); setTradition('All traditions'); }}>Clear filters</button></div>}
    </div>
  );
}

function DestinationDetail({ destination, onToggleFavorite, favorite }) {
  if (!destination) return <NotFound message="That destination is not in this guide." href={createRouteHash('travel', 'destinations')} />;
  const guide = destinationGuides[destination.id] || (destination.isSacred ? {
    highlights: [
      `${destination.name} · ${destination.siteType}`,
      'Explore the temple precincts and surrounding local heritage',
      'Ask locally about current access, dress and photography expectations',
    ],
    localTip: 'Temple access, opening times and visitor expectations can change. Confirm current details with official temple and local tourism sources before travelling.',
  } : null);
  if (!guide) return <NotFound message="That destination guide is not available yet." href={createRouteHash('travel', 'destinations')} />;

  return (
    <div className="page-enter">
      <PageHeading eyebrow={`${destination.category} · ${destination.region.toUpperCase()}`} title={destination.name} description={destination.description} backHref={createRouteHash('travel', 'destinations')} backLabel="All destinations" />
      <section className="destination-detail-hero">
        <img src={destination.image} alt={destination.imageAlt || `${destination.name}, ${destination.region}`} />
        <div className="destination-detail-overlay"><span>{destination.region}</span><strong>{destination.days} is a lovely start</strong></div>
        {destination.imageCredit && (
          <a className="destination-photo-credit" href={destination.imageCreditUrl} target="_blank" rel="noreferrer">
            Photo: {destination.imageCredit}
          </a>
        )}
        <button
          type="button"
          className={`detail-save-button${favorite ? ' is-favorite' : ''}`}
          aria-pressed={favorite}
          onClick={() => onToggleFavorite(destination.id)}
        >{favorite ? '♥ Saved' : '♡ Save place'}</button>
      </section>
      <div className="detail-content-grid">
        <div>
          <section className="detail-copy-block">
            <p className="eyebrow">GET TO KNOW THE PLACE</p>
            <h3>A destination with its own rhythm</h3>
            <p>{destination.description} Take time to explore beyond the landmark: meet local makers, pause over regional food, and leave room for the unexpected.</p>
          </section>
          <section className="detail-copy-block">
            <p className="eyebrow">A FEW HIGHLIGHTS</p>
            <div className="detail-highlights">
              {guide.highlights.map((highlight, index) => <div key={highlight}><span>0{index + 1}</span><strong>{highlight}</strong></div>)}
            </div>
          </section>
        </div>
        <aside className="detail-side-card">
          <p className="eyebrow">BEFORE YOU GO</p>
          <h3>Local note</h3>
          <p>{guide.localTip}</p>
          <div className="detail-fact"><span>Good first visit</span><strong>{destination.days}</strong></div>
          {destination.rating && <div className="detail-fact"><span>Traveller rating</span><strong>★ {destination.rating} / 5</strong></div>}
          <a className="primary-page-link" href={createRouteHash('hospitality', 'properties')}>Find a place to stay <span aria-hidden="true">→</span></a>
        </aside>
      </div>
      <RelatedDestinations currentId={destination.id} />
    </div>
  );
}

function FestivalCard({ festival, index }) {
  return (
    <article className="festival-directory-card" style={{ '--card-index': Math.min(index, 10) }}>
      <a className="festival-photo-link" href={createRouteHash('travel', 'festival', festival.id)} aria-label={`Read about ${festival.name}`}>
        <img src={festival.image} alt={festival.imageAlt} loading="lazy" />
        <span className="festival-photo-season">{festival.season}</span>
        <span className="festival-photo-arrow" aria-hidden="true">↗</span>
        <span className="image-hover-caption">{festival.tradition} · Read the festival guide</span>
      </a>
      <div className="festival-directory-copy">
        <span className="eyebrow">{festival.region}</span>
        <h3><a href={createRouteHash('travel', 'festival', festival.id)}>{festival.name}</a></h3>
        <p>{festival.tradition}</p>
        <a className="card-more-link" href={createRouteHash('travel', 'festival', festival.id)}>Read festival guide <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}

function FestivalDirectory({ search }) {
  const query = search.trim().toLowerCase();
  const visibleFestivals = festivals.filter((festival) =>
    `${festival.name} ${festival.season} ${festival.region} ${festival.tradition}`.toLowerCase().includes(query),
  );
  return (
    <div className="page-enter">
      <PageHeading eyebrow="FAITHS · REGIONS · COMMUNITY CALENDARS" title="A year of festivals & culture" description="Explore seasonal celebrations, regional fairs and community traditions from across India." />
      <div className="festival-note-banner"><span aria-hidden="true">✳</span><p>Festival dates and customs vary by community and calendar. Seasonal windows are approximate guides; confirm current dates and local visitor guidance before planning.</p></div>
      <div className="directory-summary"><strong>{visibleFestivals.length}</strong><span>festival guides</span><span className="directory-summary-divider" /><span>Plus celebrations from other Indian traditions</span></div>
      {visibleFestivals.length ? (
        <div className="festival-catalog-grid">
          {visibleFestivals.map((festival, index) => <FestivalCard festival={festival} index={index} key={festival.id} />)}
        </div>
      ) : <div className="empty-search"><span aria-hidden="true">⌕</span><p>No festivals match “{search}”.</p><span>Search by festival name, season, or region.</span></div>}
      {!query && (
        <section className="other-celebrations">
          <div className="other-celebrations-heading"><div><p className="eyebrow">INDIA CELEBRATES TOGETHER</p><h3>More festivals & cultural gatherings</h3></div><p>Many faiths, languages and local calendars share the year.</p></div>
          <div className="celebration-pills">{otherCelebrations.map((celebration) => <div className="celebration-pill" key={celebration.name}><strong>{celebration.name}</strong><span>{celebration.region} · {celebration.season}</span></div>)}</div>
        </section>
      )}
    </div>
  );
}

function FestivalDetail({ festival }) {
  if (!festival) return <NotFound message="That festival is not in this guide." href={createRouteHash('travel', 'festivals')} />;
  const festivalTips = [
    `Festival season: approximately ${festival.season}.`,
    `Regional traditions are especially associated with ${festival.region}.`,
    'Dates, public events and visitor access can change; confirm locally before you travel.',
  ];

  return (
    <div className="page-enter">
      <PageHeading eyebrow={`FESTIVAL GUIDE · ${festival.region.toUpperCase()}`} title={festival.name} description={festival.tradition} backHref={createRouteHash('travel', 'festivals')} backLabel="All festivals" />
      <section className="festival-detail-hero">
        <img src={festival.image} alt={festival.imageAlt} />
        <span className="festival-detail-image-caption">A FESTIVAL GUIDE · {festival.region.toUpperCase()}</span>
      </section>
      <div className="detail-content-grid">
        <div>
          <section className="detail-copy-block">
            <p className="eyebrow">THE FESTIVAL</p>
            <h3>Tradition, community and celebration</h3>
            <p>{festival.tradition}. Across India, customs can vary significantly between regions and communities. Ask local hosts about the meaning of particular rituals, and take part respectfully.</p>
          </section>
          <section className="detail-copy-block">
            <p className="eyebrow">A THOUGHTFUL VISIT</p>
            <div className="detail-highlights">
              {festivalTips.map((tip, index) => <div key={tip}><span>0{index + 1}</span><strong>{tip}</strong></div>)}
            </div>
          </section>
        </div>
        <aside className="detail-side-card festival-detail-facts">
          <p className="eyebrow">PLAN AROUND THE MOMENT</p>
          <h3>{festival.name}</h3>
          <div className="detail-fact"><span>Usual season</span><strong>{festival.season}</strong></div>
          <div className="detail-fact"><span>Tradition</span><strong>{festival.region}</strong></div>
          <p className="detail-small-print">Seasonal timing is indicative. Festival dates often change each year.</p>
          <a className="primary-page-link" href={createRouteHash('travel', 'destinations')}>Explore nearby places <span aria-hidden="true">→</span></a>
        </aside>
      </div>
      <RelatedFestivals currentId={festival.id} />
    </div>
  );
}

function FoodDirectory({ search, onNavigate }) {
  const [region, setRegion] = useState('All regions');
  const [style, setStyle] = useState('All experience types');
  const query = search.trim().toLowerCase();
  const regions = [...new Set(foodExperiences.map((experience) => experience.region))].sort();
  const styles = [...new Set(foodExperiences.map((experience) => experience.tag))].sort();
  const visibleExperiences = foodExperiences.filter((experience) =>
    (region === 'All regions' || experience.region === region) &&
    (style === 'All experience types' || experience.tag === style) &&
    `${experience.title} ${experience.place} ${experience.tag} ${experience.description} ${(experience.dishes || []).join(' ')}`.toLowerCase().includes(query),
  );
  return (
    <div className="page-enter">
      <PageHeading eyebrow="FOLLOW YOUR APPETITE" title="India, one delicious bite at a time" description="Meet the people, markets and regional kitchens behind India's extraordinary food traditions." />
      <div className="directory-filter-row">
        <label><span>Region</span><select aria-label="Filter food by region" value={region} onChange={(event) => setRegion(event.target.value)}><option>All regions</option>{regions.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span>Experience</span><select aria-label="Filter food by experience type" value={style} onChange={(event) => setStyle(event.target.value)}><option>All experience types</option>{styles.map((item) => <option key={item}>{item}</option>)}</select></label>
        {(region !== 'All regions' || style !== 'All experience types') && <button type="button" className="filter-reset" onClick={() => { setRegion('All regions'); setStyle('All experience types'); }}>Reset filters</button>}
      </div>
      <div className="directory-summary"><strong>{visibleExperiences.length}</strong><span>matching food experiences</span><span className="directory-summary-divider" /><span>Browse by region, dish or experience</span></div>
      {visibleExperiences.length ? (
        <div className="experience-grid">
          {visibleExperiences.map((experience, index) => (
            <a className="experience-card" href={createRouteHash('travel', 'experience', experience.id)} key={experience.id} style={{ '--card-index': Math.min(index, 10) }}>
              <div className="experience-image"><img src={experience.image} alt="" loading="lazy" /><span>{experience.tag} · {experience.time}</span></div>
              <div className="experience-copy"><p className="eyebrow">{experience.place}</p><h3>{experience.title}</h3><p>{experience.description}</p><span className="card-more-link">Explore this experience <span aria-hidden="true">→</span></span></div>
            </a>
          ))}
        </div>
      ) : <div className="empty-search"><p>No experiences match “{search || region}”.</p><span>Try a city, dish, or experience type.</span><button type="button" onClick={() => { setRegion('All regions'); setStyle('All experience types'); }}>Clear filters</button></div>}
      <button className="inline-text-button" type="button" onClick={() => onNavigate('travel', 'guide')}>Read our food & dining travel tips <span aria-hidden="true">→</span></button>
    </div>
  );
}

function ExperienceDetail({ experience }) {
  if (!experience) return <NotFound message="That experience is not in this guide." href={createRouteHash('travel', 'food')} />;
  return (
    <div className="page-enter">
      <PageHeading eyebrow={`${experience.tag} · ${experience.place.toUpperCase()}`} title={experience.title} description={experience.description} backHref={createRouteHash('travel', 'food')} backLabel="All experiences" />
      <section className="experience-detail-hero"><img src={experience.image} alt={`${experience.title} in ${experience.place}`} /><span>{experience.time} · Hosted locally</span></section>
      <div className="detail-content-grid">
        <section className="detail-copy-block">
          <p className="eyebrow">WHAT TO EXPECT</p><h3>A more personal way to explore local food</h3>
          <p>{experience.description} This experience is designed to introduce local ingredients and food traditions through the people who know them best. Ask the host about accessibility, allergies and dietary preferences before confirming.</p>
          <div className="detail-highlights">{experience.includes.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}</div>
          {experience.dishes?.length > 0 && <section className="food-speciality-list"><p className="eyebrow">REGIONAL SPECIALITIES TO ASK ABOUT</p><div>{experience.dishes.map((dish) => <span key={dish}>{dish}</span>)}</div></section>}
        </section>
        <aside className="detail-side-card"><p className="eyebrow">EXPERIENCE DETAILS</p><h3>{experience.title}</h3><div className="detail-fact"><span>Location</span><strong>{experience.place}</strong></div><div className="detail-fact"><span>Typical duration</span><strong>{experience.time}</strong></div><p className="detail-small-print">Example listing only. Confirm host availability, price and dietary accommodations before booking.</p><a className="primary-page-link" href="mailto:hello@saffronandsage.example">Ask a local host <span aria-hidden="true">↗</span></a></aside>
      </div>
    </div>
  );
}

function TransportPage() {
  const options = [
    { icon: '▰', label: 'RAIL', title: 'Long-distance trains', copy: 'Rail connects many major cities and regional centres. Popular routes and overnight berths can sell out well ahead; use official railway channels and allow buffer time.' },
    { icon: '✈', label: 'AIR', title: 'Domestic flights', copy: 'Flights are useful for long distances. Compare airport locations, baggage rules and total transfer time—not just the flight duration.' },
    { icon: '↗', label: 'ROAD', title: 'Drivers & road journeys', copy: 'For regional routes, agree on the itinerary, inclusions and fare with a licensed operator before departure. Road conditions and journey times vary.' },
    { icon: '⌖', label: 'CITY', title: 'Getting around locally', copy: 'Use registered taxi or ride services where available. Confirm pickup points and share your route with someone you trust.' },
  ];
  return (
    <div className="page-enter">
      <PageHeading eyebrow="THE JOURNEY BETWEEN THE MOMENTS" title="Getting around India" description="A little planning makes long distances and local connections feel much easier." />
      <div className="transport-grid">{options.map((option, index) => <article className="transport-card" key={option.label} style={{ '--card-index': index }}><span className="transport-icon" aria-hidden="true">{option.icon}</span><p className="eyebrow">{option.label}</p><h3>{option.title}</h3><p>{option.copy}</p></article>)}</div>
      <div className="travel-advisory"><span aria-hidden="true">ⓘ</span><p><strong>Before you go:</strong> Check current visa rules, regional travel advisories, public-holiday schedules and health guidance with official sources.</p></div>
    </div>
  );
}

function HealthDirectory({ search, detailId }) {
  const [city, setCity] = useState('All cities');
  const query = search.trim().toLowerCase();
  const cities = [...new Set(healthcareFacilities.map((facility) => facility.city))].sort();
  const facilities = healthcareFacilities.filter((facility) =>
    (!detailId || facility.id === detailId) &&
    (city === 'All cities' || facility.city === city) &&
    `${facility.name} ${facility.city} ${facility.region} ${facility.type}`.toLowerCase().includes(query),
  );

  return (
    <div className="page-enter">
      <PageHeading eyebrow="VISITOR WELLBEING · HEALTHCARE" title="Hospitals & health support" description="A small starting directory of established hospitals in major visitor hubs. It is not a complete list, live availability service or medical advice." />
      <section className="health-emergency-card">
        <div><p className="eyebrow">URGENT HELP IN INDIA</p><h3>For an immediate emergency</h3><p>Call the national emergency number or ask your accommodation to contact local emergency services. Confirm the latest instructions and local availability.</p></div>
        <div className="health-emergency-actions"><a className="health-call-link" href="tel:112">Call 112</a><a href="https://112.gov.in/" target="_blank" rel="noreferrer">Official 112 India portal ↗</a></div>
      </section>
      <div className="directory-filter-row">
        <label><span>City</span><select aria-label="Filter hospitals by city" value={city} onChange={(event) => setCity(event.target.value)}><option>All cities</option>{cities.map((item) => <option key={item}>{item}</option>)}</select></label>
        {detailId && <a className="filter-reset" href={createRouteHash('travel', 'health')}>Show all listed hospitals</a>}
      </div>
      <div className="directory-summary"><strong>{facilities.length}</strong><span>listed facilities</span><span className="directory-summary-divider" /><span>Verify current location, services and eligibility on the official site</span></div>
      {facilities.length ? (
        <div className="health-facility-grid">
          {facilities.map((facility, index) => (
            <article className="health-facility-card" key={facility.id} style={{ '--card-index': index }}>
              <span className="health-facility-icon" aria-hidden="true">✚</span>
              <p className="eyebrow">{facility.city} · {facility.region}</p>
              <h3>{facility.name}</h3>
              <p>{facility.type}</p>
              <a href={facility.website} target="_blank" rel="noreferrer">Visit official website <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      ) : <div className="empty-search"><span aria-hidden="true">⌕</span><p>No listed hospitals match “{search || city}”.</p><span>Try another city or search term.</span><button type="button" onClick={() => setCity('All cities')}>Clear filter</button></div>}
      <div className="travel-advisory"><span aria-hidden="true">ⓘ</span><p><strong>Directory note:</strong> These are example listings, not endorsements or a complete national directory. For urgent care, use local emergency services and verify the nearest suitable facility with official sources or your accommodation.</p></div>
    </div>
  );
}

function TravelerGuide() {
  const tips = [
    ['Small courtesies', 'A namaste and a little patience open a lot of doors. Dress modestly at places of worship and follow posted guidance.'],
    ['Getting around', 'Pre-book popular long-distance train journeys; use licensed local transport and agree on route and fare in advance.'],
    ['Food & wellbeing', 'Use sealed drinking water, ask about spice levels, and tell your host about allergies and dietary restrictions.'],
    ['Respect local life', 'Ask permission before photographing people, homes or ceremonies. Support local businesses and craftspeople.'],
    ['Money & connectivity', 'Keep a small amount of cash for local purchases. Check international card fees and mobile coverage before departure.'],
    ['Season & packing', 'India spans multiple climates. Check destination-specific forecasts and pack for your route, not just the national season.'],
  ];
  return (
    <div className="page-enter">
      <PageHeading eyebrow="TRAVEL GENTLY · FEEL AT HOME" title="A thoughtful traveler’s guide" description="Useful context for your first visit. Customs differ across regions and communities, so local guidance always comes first." />
      <div className="guide-page-grid">{tips.map(([title, copy], index) => <article className="guide-page-card" key={title} style={{ '--card-index': index }}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      <div className="travel-advisory"><span aria-hidden="true">ⓘ</span><p><strong>For emergencies:</strong> Save local emergency contacts, your embassy or consulate details, and your accommodation address before setting out. Follow official advice.</p></div>
    </div>
  );
}

function RelatedDestinations({ currentId }) {
  const related = allDestinations.filter((destination) => destination.id !== currentId).slice(0, 3);
  return <section className="related-content"><div className="overview-block-heading"><div><p className="eyebrow">KEEP EXPLORING</p><h2>More places to discover</h2></div><a className="text-link" href={createRouteHash('travel', 'destinations')}>All destinations ↗</a></div><div className="destination-grid">{related.map((destination, index) => <DestinationCard destination={destination} key={destination.id} index={index} />)}</div></section>;
}

function RelatedFestivals({ currentId }) {
  const related = festivals.filter((festival) => festival.id !== currentId).slice(0, 3);
  return <section className="related-content"><div className="overview-block-heading"><div><p className="eyebrow">MORE REASONS TO GATHER</p><h2>Discover another celebration</h2></div><a className="text-link" href={createRouteHash('travel', 'festivals')}>Festival calendar ↗</a></div><div className="festival-catalog-grid related-festivals">{related.map((festival, index) => <FestivalCard festival={festival} index={index} key={festival.id} />)}</div></section>;
}

function NotFound({ message, href }) {
  return <div className="page-enter"><div className="empty-search"><p>{message}</p><a className="primary-page-link" href={href}>Return to the guide <span aria-hidden="true">→</span></a></div></div>;
}

function TravelContent({ page, detailId, destinations, search, favorites, onToggleFavorite, onNotice, onNavigate }) {
  const destination = allDestinations.find((item) => item.id === detailId);
  const festival = festivals.find((item) => item.id === detailId);
  const experience = foodExperiences.find((item) => item.id === detailId);

  switch (page) {
    case 'overview':
      return <TravelOverview destinations={allDestinations} onNotice={onNotice} />;
    case 'destinations':
      return <DestinationDirectory destinations={destinations} search={search} favorites={favorites} onToggleFavorite={onToggleFavorite} />;
    case 'sacred-sites':
      return <SacredSitesDirectory destinations={destinations} search={search} />;
    case 'destination':
      return <DestinationDetail destination={destination} favorite={favorites.includes(detailId)} onToggleFavorite={onToggleFavorite} />;
    case 'festivals':
      return <FestivalDirectory search={search} />;
    case 'festival':
      return <FestivalDetail festival={festival} />;
    case 'food':
      return <FoodDirectory search={search} onNavigate={onNavigate} />;
    case 'experience':
      return <ExperienceDetail experience={experience} />;
    case 'transport':
      return <TransportPage />;
    case 'health':
      return <HealthDirectory search={search} detailId={detailId} />;
    case 'currency':
      return <div className="page-enter currency-page"><PageHeading eyebrow="MONEY, MADE SIMPLE" title="Your India money guide" description="Convert between common visitor currencies and INR for trip planning. Exchange rates are indicative only, not live financial data." /><CurrencyConverter /></div>;
    case 'guide':
      return <TravelerGuide />;
    default:
      return <NotFound message="We couldn't find that travel page." href={createRouteHash('travel', 'overview')} />;
  }
}

export default TravelContent;
