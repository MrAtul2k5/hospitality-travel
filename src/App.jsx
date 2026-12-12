import { useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import AuthPage from './components/AuthPage';
import HospitalityContent from './components/HospitalityContent';
import ImageCarousel from './components/ImageCarousel';
import Sidebar from './components/Sidebar';
import TravelContent from './components/TravelContent';
import { createRouteHash, readRoute } from './utils/routes';
import { destinations, festivals, foodExperiences, healthcareFacilities, hotels } from './data/travelData';

const pageTitles = {
  travel: {
    overview: 'Namaste, Kartik',
    destinations: 'Places to discover',
    'sacred-sites': 'Sacred sites & pilgrimage',
    destination: 'A closer look',
    festivals: 'India’s festival calendar',
    festival: 'Festival story',
    food: 'Food & local experiences',
    experience: 'A taste of place',
    transport: 'Getting around India',
    currency: 'Your India money guide',
    guide: 'Your traveler guide',
    health: 'Health & hospitals',
  },
  hospitality: {
    overview: 'Welcome, Kartik',
    properties: 'Find your stay',
    property: 'Inside the property',
    services: 'Guest services',
    requests: 'Your stay requests',
    dining: 'Dining & wellness',
  },
};

function App() {
  const [route, setRoute] = useState(() => readRoute());
  const [search, setSearch] = useState('');
  const [searchCategory, setSearchCategory] = useState('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSearchIndex, setActiveSearchIndex] = useState(0);
  const [profileName, setProfileName] = useState('Kartik');
  const [favorites, setFavorites] = useState([]);
  const [bookingRequests, setBookingRequests] = useState([]);
  const [serviceRequests, setServiceRequests] = useState([]);
  const [notice, setNotice] = useState('');
  const noticeTimeout = useRef(null);
  const searchInput = useRef(null);

  useEffect(() => {
    const handleHashChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [route.mode, route.page, route.detailId]);

  useEffect(() => () => window.clearTimeout(noticeTimeout.current), []);

  useEffect(() => {
    const handleSearchShortcut = (event) => {
      if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName) && route.mode !== 'auth') {
        event.preventDefault();
        searchInput.current?.focus();
      }
      if (event.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('keydown', handleSearchShortcut);
    return () => document.removeEventListener('keydown', handleSearchShortcut);
  }, [route.mode]);

  const navigate = (mode, page = 'overview', detailId = null) => {
    const hash = createRouteHash(mode, page, detailId);
    if (mode !== route.mode) setSearch('');
    setSearchOpen(false);
    if (window.location.hash === hash) {
      setRoute(readRoute(hash));
    } else {
      window.location.hash = hash;
    }
  };

  const showNotice = (message) => {
    setNotice(message);
    window.clearTimeout(noticeTimeout.current);
    noticeTimeout.current = window.setTimeout(() => setNotice(''), 3500);
  };

  const visibleDestinations = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return destinations;

    return destinations.filter((destination) =>
      `${destination.name} ${destination.region} ${destination.description} ${destination.category} ${destination.siteType || ''}`
        .toLowerCase()
        .includes(query),
    );
  }, [search]);

  const visibleHotels = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return hotels;

    return hotels.filter((hotel) =>
      `${hotel.name} ${hotel.city} ${hotel.region} ${hotel.type} ${hotel.description} ${hotel.amenities.join(' ')}`
        .toLowerCase()
        .includes(query),
    );
  }, [search]);

  const searchIndex = useMemo(() => [
    ...destinations.map((item) => ({
      category: 'destinations',
      label: item.isSacred ? 'Sacred site' : 'Destination',
      title: item.name,
      subtitle: `${item.region} · ${item.description}`,
      image: item.image,
      mode: 'travel',
      page: 'destination',
      id: item.id,
      keywords: `${item.name} ${item.region} ${item.category} ${item.siteType || ''} ${item.description}`,
    })),
    ...festivals.map((item) => ({
      category: 'festivals',
      label: 'Festival',
      title: item.name,
      subtitle: `${item.season} · ${item.region} · ${item.tradition}`,
      image: item.image,
      mode: 'travel',
      page: 'festival',
      id: item.id,
      keywords: `${item.name} ${item.season} ${item.region} ${item.tradition}`,
    })),
    ...foodExperiences.map((item) => ({
      category: 'food',
      label: 'Food experience',
      title: item.title,
      subtitle: `${item.place} · ${item.description}`,
      image: item.image,
      mode: 'travel',
      page: 'experience',
      id: item.id,
      keywords: `${item.title} ${item.place} ${item.description} ${item.tag} ${(item.dishes || []).join(' ')}`,
    })),
    ...hotels.map((item) => ({
      category: 'stays',
      label: 'Stay',
      title: item.name,
      subtitle: `${item.city} · ${item.type} · ${item.description}`,
      image: item.image,
      mode: 'hospitality',
      page: 'property',
      id: item.id,
      keywords: `${item.name} ${item.city} ${item.region} ${item.type} ${item.description} ${item.amenities.join(' ')}`,
    })),
    ...healthcareFacilities.map((item) => ({
      category: 'hospitals',
      label: 'Hospital',
      title: item.name,
      subtitle: `${item.city} · ${item.type}`,
      image: destinations.find((destination) => destination.id === 'delhi')?.image,
      mode: 'travel',
      page: 'health',
      id: item.id,
      keywords: `${item.name} ${item.city} ${item.region} ${item.type}`,
    })),
  ], []);

  const searchResults = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [];
    return searchIndex
      .filter((item) => (searchCategory === 'all' || item.category === searchCategory) && item.keywords.toLowerCase().includes(query))
      .slice(0, 7);
  }, [search, searchCategory, searchIndex]);

  const selectSearchResult = (item) => {
    setSearch('');
    navigate(item.mode, item.page, item.id);
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === 'ArrowDown' && searchResults.length) {
      event.preventDefault();
      setActiveSearchIndex((index) => (index + 1) % searchResults.length);
    } else if (event.key === 'ArrowUp' && searchResults.length) {
      event.preventDefault();
      setActiveSearchIndex((index) => (index - 1 + searchResults.length) % searchResults.length);
    } else if (event.key === 'Enter' && searchResults.length) {
      event.preventDefault();
      selectSearchResult(searchResults[activeSearchIndex] || searchResults[0]);
    }
  };

  const toggleFavorite = (destinationId) => {
    setFavorites((current) =>
      current.includes(destinationId)
        ? current.filter((id) => id !== destinationId)
        : [...current, destinationId],
    );
  };

  const createBookingRequest = (request) => {
    setBookingRequests((current) => [
      { ...request, id: `${Date.now()}-${request.hotel.id}`, status: 'Request saved', type: 'stay' },
      ...current,
    ]);
    showNotice(`Your request for ${request.hotel.name} is saved as a draft`);
  };

  const createServiceRequest = (request) => {
    setServiceRequests((current) => [
      { ...request, id: `${Date.now()}-${current.length}`, status: 'Saved locally' },
      ...current,
    ]);
    showNotice(`${request.service} request saved for ${request.property}`);
  };

  const { mode, page, detailId } = route;
  const isTravel = mode === 'travel';
  const showSearch = mode !== 'auth';
  const showRail = page === 'overview';
  const savedRequestCount = bookingRequests.length + serviceRequests.length;
  const title = page === 'overview' && mode === 'travel'
    ? `Namaste, ${profileName}`
    : page === 'overview' && mode === 'hospitality'
      ? `Welcome, ${profileName}`
      : pageTitles[mode]?.[page] || 'Explore India';

  if (mode === 'auth') {
    return (
      <AuthPage
        page={page}
        onAuthenticated={(name) => {
          setProfileName(name);
          navigate('travel', 'overview');
          showNotice(`Welcome to Saffron & Sage, ${name}. This is a demo session.`);
        }}
      />
    );
  }

  return (
    <div className={`app-shell mode-${mode}`}>
      <Sidebar mode={mode} page={page} profileName={profileName} />
      <div className="app-main">
        <header className="topbar">
          <div className="topbar-title">
            <p className="eyebrow">{isTravel ? 'TRAVEL · INDIA' : 'HOSPITALITY · INDIA'}</p>
            <h1>{title} <span aria-hidden="true">✦</span></h1>
          </div>
          <div className="topbar-actions">
            {showSearch && (
              <div
                className="search-control"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    window.setTimeout(() => setSearchOpen(false), 100);
                  }
                }}
              >
                <label className="search-box">
                  <span className="search-icon" aria-hidden="true">⌕</span>
                  <input
                    ref={searchInput}
                    role="combobox"
                    aria-label="Search India"
                    aria-autocomplete="list"
                    aria-expanded={searchOpen}
                    aria-controls="global-search-results"
                    aria-activedescendant={searchResults.length ? `search-result-${activeSearchIndex}` : undefined}
                    placeholder="Search places, festivals, food, stays & hospitals..."
                    value={search}
                    onFocus={() => setSearchOpen(true)}
                    onKeyDown={handleSearchKeyDown}
                    onChange={(event) => { setSearch(event.target.value); setActiveSearchIndex(0); setSearchOpen(true); }}
                  />
                  {search ? <button className="search-clear" type="button" aria-label="Clear search" onClick={() => { setSearch(''); setSearchOpen(true); searchInput.current?.focus(); }}>×</button> : <kbd>/</kbd>}
                  <select aria-label="Search category" value={searchCategory} onChange={(event) => { setSearchCategory(event.target.value); setActiveSearchIndex(0); setSearchOpen(true); }}>
                    <option value="all">All</option>
                    <option value="destinations">Places</option>
                    <option value="festivals">Festivals</option>
                    <option value="food">Food</option>
                    <option value="stays">Stays</option>
                    <option value="hospitals">Hospitals</option>
                  </select>
                </label>
                {searchOpen && (
                  <div className="search-results-panel" id="global-search-results" role="listbox" aria-label="Search results">
                    {search.trim() ? searchResults.length ? (
                      <>
                        <p className="search-panel-label">{searchResults.length} {searchResults.length === 1 ? 'match' : 'matches'} · {searchCategory === 'all' ? 'all India guides' : searchCategory}</p>
                        {searchResults.map((item, index) => (
                          <button
                            type="button"
                            role="option"
                            aria-selected={index === activeSearchIndex}
                            id={`search-result-${index}`}
                            className={`search-result${index === activeSearchIndex ? ' is-active' : ''}`}
                            key={`${item.category}-${item.id}`}
                            onMouseEnter={() => setActiveSearchIndex(index)}
                            onClick={() => selectSearchResult(item)}
                          >
                            <img src={item.image} alt="" />
                            <span className="search-result-copy"><small>{item.label}</small><strong>{item.title}</strong><span>{item.subtitle}</span></span>
                            <span className="search-result-arrow" aria-hidden="true">↗</span>
                          </button>
                        ))}
                      </>
                    ) : <p className="search-no-results">No matches found. Try a different phrase or category.</p> : (
                      <div className="search-empty-panel"><strong>Explore across India</strong><span>Search destinations, sacred sites, festivals, regional food, curated stays and example hospitals.</span><div>{['Jaipur', 'Holi', 'Kedarnath', 'Biryani', 'AIIMS'].map((term) => <button type="button" key={term} onClick={() => setSearch(term)}>{term}</button>)}</div></div>
                    )}
                  </div>
                )}
              </div>
            )}
            <button
              className="mode-switch"
              type="button"
              onClick={() => navigate(isTravel ? 'hospitality' : 'travel')}
              aria-label={`Switch to ${isTravel ? 'hospitality' : 'travel'} workspace`}
            >
              <span aria-hidden="true">{isTravel ? '⌂' : '⌖'}</span>
              <span>Switch to {isTravel ? 'Hospitality' : 'Travel'}</span>
              <span aria-hidden="true">↗</span>
            </button>
            <a className="auth-header-link" href={createRouteHash('auth', 'login')}>Log in</a>
            <a className="auth-header-signup" href={createRouteHash('auth', 'signup')}>Sign up</a>
          </div>
        </header>

        <div className={`dashboard-layout${showRail ? '' : ' single-page-layout'}`}>
          <main className="dashboard-content" key={`${mode}-${page}-${detailId || ''}`}>
            {isTravel ? (
              <TravelContent
                page={page}
                detailId={detailId}
                destinations={visibleDestinations}
                search={search}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onNotice={showNotice}
                onNavigate={navigate}
              />
            ) : (
              <HospitalityContent
                page={page}
                detailId={detailId}
                hotels={visibleHotels}
                allHotels={hotels}
                search={search}
                bookingRequests={bookingRequests}
                serviceRequests={serviceRequests}
                onCreateBookingRequest={createBookingRequest}
                onCreateServiceRequest={createServiceRequest}
                onNotice={showNotice}
                onNavigate={navigate}
              />
            )}
          </main>
          {showRail && (
            <aside className="trip-rail" aria-label={isTravel ? 'Travel planning tools' : 'Hospitality overview'}>
              {isTravel ? (
                <>
                  <section className="trip-card">
                    <div className="rail-heading">
                      <div><p className="eyebrow">YOUR INDIA ITINERARY</p><h2>India, in the making</h2></div>
                      <span className="trip-sparkle" aria-hidden="true">✳</span>
                    </div>
                    <div className="trip-map" role="img" aria-label="Illustrated map of India">
                      <span className="map-route map-route-one" />
                      <span className="map-route map-route-two" />
                      <span className="map-pin pin-jaipur">Jaipur</span>
                      <span className="map-pin pin-delhi">Delhi</span>
                      <span className="map-pin pin-agra">Agra</span>
                      <span className="map-pin pin-goa">Goa</span>
                      <span className="map-shape" aria-hidden="true">INDIA</span>
                    </div>
                    <div className="trip-progress">
                      <div className="trip-progress-copy"><span>Your saved places</span><strong>{favorites.length} saved</strong></div>
                      <div className="progress-track"><span style={{ width: `${Math.min(favorites.length * 12, 100)}%` }} /></div>
                    </div>
                    <a className="rail-link" href={createRouteHash('travel', 'destinations')}>Explore destinations <span aria-hidden="true">↗</span></a>
                  </section>
                  <section className="local-note">
                    <div className="note-icon" aria-hidden="true">☼</div>
                    <div>
                      <p className="eyebrow">A LITTLE LOCAL KNOW-HOW</p>
                      <p>Take your shoes off before entering a temple. A small gesture, a lovely first impression.</p>
                      <a href={createRouteHash('travel', 'guide')}>More useful tips <span aria-hidden="true">→</span></a>
                    </div>
                  </section>
                </>
              ) : (
                <>
                  <section className="hospitality-rail-card">
                    <p className="eyebrow">YOUR STAY REQUESTS</p>
                    <h2>{savedRequestCount ? `${savedRequestCount} saved request${savedRequestCount === 1 ? '' : 's'}` : 'A stay that feels right'}</h2>
                    <p>{savedRequestCount
                      ? 'Requests are saved for this visit. Property availability and service delivery need direct confirmation.'
                      : 'Compare a curated mix of palace hotels, thoughtful homestays and restorative retreats.'}</p>
                    {(bookingRequests.length > 0 || serviceRequests.length > 0) && (
                      <ul className="request-list">
                        {[...bookingRequests.map((request) => ({
                          ...request,
                          title: request.hotel.name,
                          detail: `${request.checkIn} · ${request.guests} guest${request.guests === '1' ? '' : 's'}`,
                        })), ...serviceRequests.map((request) => ({
                          ...request,
                          title: request.service,
                          detail: request.property,
                        }))].slice(0, 5).map((request) => (
                          <li key={request.id}>
                            <span><strong>{request.title}</strong><small>{request.detail}</small></span>
                            <span className="request-status">{request.status}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <a className="rail-link" href={createRouteHash('hospitality', 'properties')}>Browse properties <span aria-hidden="true">↗</span></a>
                  </section>
                  <section className="local-note hospitality-note">
                    <div className="note-icon" aria-hidden="true">✧</div>
                    <div>
                      <p className="eyebrow">A NOTE ABOUT BOOKINGS</p>
                      <p>Requests in this preview are saved in memory. Confirm prices, room availability and policies directly with the property.</p>
                    </div>
                  </section>
                </>
              )}
            </aside>
          )}
        </div>
      </div>
      {notice && <div className="toast" role="status"><span aria-hidden="true">✓</span>{notice}</div>}
      <span className="sr-only" aria-live="polite">{favorites.length ? `${favorites.length} saved places` : ''}</span>
    </div>
  );
}

export default App;
