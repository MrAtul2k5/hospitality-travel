import { createRouteHash } from '../utils/routes';

const navigation = {
  travel: [
    { label: 'Travel overview', icon: '⌂', page: 'overview' },
    { label: 'Places to explore', icon: '◎', page: 'destinations' },
    { label: 'Sacred sites', icon: '✳', page: 'sacred-sites' },
    { label: 'Festivals & culture', icon: '✳', page: 'festivals' },
    { label: 'Food experiences', icon: '♨', page: 'food' },
    { label: 'Travel wellbeing', icon: '✚', page: 'health' },
    { label: 'Getting around', icon: '↗', page: 'transport' },
    { label: 'Currency guide', icon: '₹', page: 'currency' },
    { label: 'Traveler guide', icon: '⌖', page: 'guide' },
  ],
  hospitality: [
    { label: 'Healthcare overview', icon: '⌂', page: 'overview' },
    { label: 'Hospitals', icon: '✚', page: 'hospitals' },
    { label: 'Doctors', icon: '⚕', page: 'doctors' },
    { label: 'Medical shops', icon: '▣', page: 'pharmacies' },
    { label: 'Appointments', icon: '▦', page: 'appointments' },
    { label: 'Cost & duration', icon: '₹', page: 'treatments' },
    { label: 'Conditions & care topics', icon: '＋', page: 'conditions' },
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

      <div className="sidebar-label">{isTravel ? 'EXPLORE INDIA' : 'CARE DIRECTORY · INDIA'}</div>
      <nav className="sidebar-nav" aria-label={isTravel ? 'Travel navigation' : 'Healthcare navigation'}>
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
        <p>{isTravel ? 'Curious about India?' : 'Looking for care information?'}</p>
        <span>{isTravel ? 'Local context makes every journey richer.' : 'Use official providers to confirm current details.'}</span>
        <a href={isTravel ? 'mailto:hello@saffronandsage.example' : createRouteHash('hospitality', 'hospitals')}>{isTravel ? 'Talk to a local' : 'Browse hospitals'} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="sidebar-footer">
        <span className="footer-avatar">{profileName.slice(0, 1).toUpperCase()}</span>
        <span className="footer-user"><strong>{profileName}</strong><small>{isTravel ? 'Curious traveller' : 'Healthcare explorer'}</small></span>
        <a href={createRouteHash('auth', 'login')} className="more-button" aria-label="Account options">↗</a>
      </div>
    </aside>
  );
}

export default Sidebar;
