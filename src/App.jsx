import { useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import AuthPage from './components/AuthPage';
import HealthcareContent from './components/HealthcareContent';
import IndiaDistanceTracker from './components/IndiaDistanceTracker';
import Sidebar from './components/Sidebar';
import TravelContent from './components/TravelContent';
import { createRouteHash, readRoute } from './utils/routes';
import { destinations, festivals, foodExperiences, healthcareFacilities } from './data/travelData';
import { careTopics, doctors, pharmacies, treatmentEstimates } from './data/healthcareData';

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
    health: 'Travel wellbeing',
  },
  hospitality: {
    overview: 'Healthcare, made easier',
    hospitals: 'Hospital directory',
    doctors: 'Doctors by specialty',
    pharmacies: 'Medical shops',
    appointments: 'Appointment planning',
    treatments: 'Treatment costs & visit times',
    conditions: 'Conditions & care topics',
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
  const [appointmentRequests, setAppointmentRequests] = useState([]);
  const [notice, setNotice] = useState('');
  const noticeTimeout = useRef(null);
  const searchBlurTimeout = useRef(null);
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

  useEffect(() => () => {
    window.clearTimeout(noticeTimeout.current);
    window.clearTimeout(searchBlurTimeout.current);
  }, []);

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

  const searchIndex = useMemo(() => [
    ...destinations.map((item) => ({
      category: 'destinations',
      label: item.isSacred ? 'Sacred site' : 'Destination',
      title: item.name,
      subtitle: `${item.region} · ${item.description}`,
      image: item.image,
      imageCredit: item.imageCredit,
      imageCreditUrl: item.imageCreditUrl,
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
    ...healthcareFacilities.map((item) => ({
      category: 'hospitals',
      label: 'Hospital',
      title: item.name,
      subtitle: `${item.city} · ${item.type}`,
      mode: 'hospitality',
      page: 'hospitals',
      id: item.id,
      keywords: `${item.name} ${item.city} ${item.region} ${item.type}`,
    })),
    ...doctors.map((item) => ({
      category: 'doctors',
      label: 'Sample doctor profile',
      title: item.name,
      subtitle: `${item.specialty} · ${item.city}`,
      mode: 'hospitality',
      page: 'doctors',
      id: item.id,
      keywords: `${item.name} ${item.specialty} ${item.city}`,
    })),
    ...pharmacies.map((item) => ({
      category: 'pharmacies',
      label: 'Sample medical shop',
      title: item.name,
      subtitle: `${item.city} · Example listing`,
      mode: 'hospitality',
      page: 'pharmacies',
      id: item.id,
      keywords: `${item.name} ${item.city}`,
    })),
    ...treatmentEstimates.map((item) => ({
      category: 'treatments',
      label: 'Illustrative cost & time',
      title: item.name,
      subtitle: `${item.amount} · ${item.duration}`,
      mode: 'hospitality',
      page: 'treatments',
      id: item.id,
      keywords: `${item.name} ${item.amount} ${item.duration}`,
    })),
    ...careTopics.map((item) => ({
      category: 'conditions',
      label: 'Educational care topic',
      title: item.name,
      subtitle: `Possible starting point: ${item.specialty}`,
      mode: 'hospitality',
      page: 'conditions',
      id: item.id,
      keywords: `${item.name} ${item.specialty} ${item.description}`,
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

  const createAppointmentRequest = (request) => {
    setAppointmentRequests((current) => [
      { ...request, id: `${Date.now()}-${current.length}`, status: 'Not booked' },
      ...current,
    ]);
    showNotice('Demo request saved locally. No appointment was booked.');
  };

  const { mode, page, detailId } = route;
  const isTravel = mode === 'travel';
  const showSearch = mode !== 'auth';
  const showRail = page === 'overview';
  const title = page === 'overview' && mode === 'travel'
    ? `Namaste, ${profileName}`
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
            <p className="eyebrow">{isTravel ? 'TRAVEL · INDIA' : 'HEALTHCARE · INDIA'}</p>
            <h1>{title} <span aria-hidden="true">✦</span></h1>
          </div>
          <div className="topbar-actions">
            {showSearch && (
              <div
                className="search-control"
                onFocusCapture={() => {
                  window.clearTimeout(searchBlurTimeout.current);
                  setSearchOpen(true);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    window.clearTimeout(searchBlurTimeout.current);
                    searchBlurTimeout.current = window.setTimeout(() => setSearchOpen(false), 100);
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
                    placeholder="Search places, festivals, doctors, hospitals & care topics..."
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
                    <option value="hospitals">Hospitals</option>
                    <option value="doctors">Doctors</option>
                    <option value="pharmacies">Medical shops</option>
                    <option value="treatments">Costs & times</option>
                    <option value="conditions">Care topics</option>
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
                            {item.image ? <img src={item.image} alt="" /> : <span className="search-result-icon" aria-hidden="true">✚</span>}
                            <span className="search-result-copy"><small>{item.label}</small><strong>{item.title}</strong><span>{item.subtitle}</span></span>
                            <span className="search-result-arrow" aria-hidden="true">↗</span>
                          </button>
                        ))}
                        {searchResults.filter((item) => item.imageCredit).map((item) => (
                          <a
                            className="search-photo-credit"
                            href={item.imageCreditUrl}
                            key={`credit-${item.category}-${item.id}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Photo: {item.imageCredit}
                          </a>
                        ))}
                      </>
                    ) : <p className="search-no-results">No matches found. Try a different phrase or category.</p> : (
                      <div className="search-empty-panel"><strong>Explore across India</strong><span>Search destinations, festivals, hospitals, sample doctors, pharmacies, and care topics.</span><div>{['Jaipur', 'Holi', 'AIIMS', 'Cardiology', 'Dental cleaning'].map((term) => <button type="button" key={term} onClick={() => setSearch(term)}>{term}</button>)}</div></div>
                    )}
                  </div>
                )}
              </div>
            )}
            <button
              className="mode-switch"
              type="button"
              onClick={() => navigate(isTravel ? 'hospitality' : 'travel')}
              aria-label={`Switch to ${isTravel ? 'healthcare' : 'travel'} workspace`}
            >
              <span aria-hidden="true">{isTravel ? '⌂' : '⌖'}</span>
              <span>Switch to {isTravel ? 'Healthcare' : 'Travel'}</span>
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
              <HealthcareContent
                page={page}
                detailId={detailId}
                search={search}
                appointments={appointmentRequests}
                onCreateAppointment={createAppointmentRequest}
              />
            )}
          </main>
          {showRail && (
            <aside className="trip-rail" aria-label={isTravel ? 'Travel planning tools' : 'Healthcare overview'}>
              {isTravel ? (
                <>
                  <IndiaDistanceTracker />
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
                  <section className="hospitality-rail-card healthcare-rail-card">
                    <p className="eyebrow">APPOINTMENT PLANNING</p>
                    <h2>{appointmentRequests.length ? `${appointmentRequests.length} saved request${appointmentRequests.length === 1 ? '' : 's'}` : 'Plan a care visit'}</h2>
                    <p>{appointmentRequests.length
                      ? 'These are local demo requests only. No provider has received or confirmed them.'
                      : 'Save a preferred hospital, specialty, date, and time preference without entering health details.'}</p>
                    {appointmentRequests.length > 0 && (
                      <ul className="request-list">
                        {appointmentRequests.slice(0, 5).map((request) => (
                          <li key={request.id}>
                            <span><strong>{request.specialty}</strong><small>{request.preferredDate} · {request.timePreference}</small></span>
                            <span className="request-status">Not booked</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <a className="rail-link" href={createRouteHash('hospitality', 'appointments')}>Open appointment planner <span aria-hidden="true">↗</span></a>
                  </section>
                  <section className="local-note hospitality-note">
                    <div className="note-icon" aria-hidden="true">✧</div>
                    <div>
                      <p className="eyebrow">HEALTHCARE DIRECTORY NOTE</p>
                      <p>Hospital entries link to official sites. Sample provider profiles and all cost ranges are for demonstration only; confirm details directly with a qualified provider.</p>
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
