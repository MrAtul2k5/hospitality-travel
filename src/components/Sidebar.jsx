import { createRouteHash } from '../utils/routes';

const navigation = {
  travel: [
    { label: 'Travel overview', icon: '⌂', page: 'overview' },
    { label: 'Places to explore', icon: '◎', page: 'destinations' },
    { label: 'Sacred sites', icon: '✳', page: 'sacred-sites' },
    { label: 'Festivals & culture', icon: '✳', page: 'festivals' },
    { label: 'Food experiences', icon: '♨', page: 'food' },
    { label: 'Health & hospitals', icon: '✚', page: 'health' },
    { label: 'Getting around', icon: '↗', page: 'transport' },
    { label: 'Currency guide', icon: '₹', page: 'currency' },
    { label: 'Traveler guide', icon: '⌖', page: 'guide' },
  ],
  hospitality: [
    { label: 'Hospitality overview', icon: '⌂', page: 'overview' },
    { label: 'Find a stay', icon: '⌕', page: 'properties' },
    { label: 'Guest services', icon: '✧', page: 'services' },
    { label: 'Your requests', icon: '♡', page: 'requests' },
    { label: 'Dining & wellness', icon: '♨', page: 'dining' },
  ],
};

const pageParents = {
  destination: 'destinations',
  festival: 'festivals',
  experience: 'food',
  property: 'properties',
};

function Sidebar({ mode, page, profileName }) {
  const isTravel = mode === 'travel';
  const activePage = pageParents[page] || page;

  return (
    <aside className={`sidebar sidebar-${mode}`}>
      <a className="brand" href={createRouteHash(mode, 'overview')} aria-label="Saffron and Sage home">
        <span className="brand-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="brand-name">saffron<span>&</span>sage</span>
      </a>

      <div className="sidebar-label">{isTravel ? 'EXPLORE INDIA' : 'STAY WELL, STAY WELCOME'}</div>
      <nav className="sidebar-nav" aria-label={isTravel ? 'Travel navigation' : 'Hospitality navigation'}>
        {navigation[mode].map((item) => (
          <a
            className={`nav-item${activePage === item.page ? ' is-active' : ''}`}
            href={createRouteHash(mode, item.page)}
            key={item.page}
          >
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-spacer" />
      <div className="concierge-card">
        <span className="concierge-sun" aria-hidden="true">☼</span>
        <p>{isTravel ? 'Curious about India?' : 'Need a hand with your stay?'}</p>
        <span>{isTravel ? 'Local context makes every journey richer.' : 'Thoughtful help, from arrival to checkout.'}</span>
        <a href="mailto:hello@saffronandsage.example">Talk to a local <span aria-hidden="true">↗</span></a>
      </div>
      <div className="sidebar-footer">
        <span className="footer-avatar">{profileName.slice(0, 1).toUpperCase()}</span>
        <span className="footer-user"><strong>{profileName}</strong><small>Curious traveller</small></span>
        <a href={createRouteHash('auth', 'login')} className="more-button" aria-label="Account options">↗</a>
      </div>
    </aside>
  );
}

export default Sidebar;
