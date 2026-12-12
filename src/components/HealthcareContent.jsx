import { useState } from 'react';
import { createRouteHash } from '../utils/routes';
import { healthcareFacilities } from '../data/travelData';
import { careTopics, doctors, pharmacies, treatmentEstimates } from '../data/healthcareData';

function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="module-page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function HealthcareDisclaimer() {
  return (
    <div className="healthcare-disclaimer" role="note">
      <span aria-hidden="true">ⓘ</span>
      <p><strong>Demo directory, not medical advice.</strong> Doctor and pharmacy profiles are fictional examples; treatment costs are broad, illustrative estimates, not quotes. Verify providers, services, prices and availability directly. For emergencies in India, call <a href="tel:112">112</a>.</p>
    </div>
  );
}

function DirectoryFilters({ cities, city, onCityChange, label }) {
  return (
    <div className="directory-filter-row">
      <label>
        <span>City</span>
        <select aria-label={label} value={city} onChange={(event) => onCityChange(event.target.value)}>
          <option>All cities</option>
          {cities.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
    </div>
  );
}

function EmptyResults({ message, href }) {
  return (
    <div className="empty-search">
      <p>{message}</p>
      {href && <a className="primary-page-link" href={href}>Browse all listings <span aria-hidden="true">→</span></a>}
    </div>
  );
}

function HealthcareOverview() {
  const sections = [
    { page: 'hospitals', icon: '✚', title: 'Hospitals', detail: 'Browse a small, unranked directory of established facilities.' },
    { page: 'doctors', icon: '⚕', title: 'Doctors', detail: 'Explore sample profiles by specialty and city.' },
    { page: 'pharmacies', icon: '▣', title: 'Medical shops', detail: 'See example listings; stock and opening hours are not live.' },
    { page: 'appointments', icon: '▦', title: 'Appointments', detail: 'Save a request locally in this demo—nothing is booked.' },
    { page: 'treatments', icon: '₹', title: 'Cost & duration', detail: 'Review illustrative service ranges and typical visit times.' },
    { page: 'conditions', icon: '＋', title: 'Conditions & care topics', detail: 'Use educational topics to prepare for a clinician visit.' },
  ];

  return (
    <div className="page-enter">
      <PageHeading eyebrow="HEALTHCARE · INDIA" title="Healthcare, made easier" description="Explore hospital information, sample clinician and pharmacy listings, appointment planning, and indicative service costs—all in one place." />
      <HealthcareDisclaimer />
      <section className="healthcare-overview-section">
        <div className="overview-block-heading">
          <div><p className="eyebrow">YOUR CARE DIRECTORY</p><h2>Start with what you need</h2></div>
        </div>
        <div className="healthcare-overview-grid">
          {sections.map((section, index) => (
            <a className="healthcare-overview-card" href={createRouteHash('hospitality', section.page)} key={section.page} style={{ '--card-index': Math.min(index, 10) }}>
              <span className="healthcare-card-icon" aria-hidden="true">{section.icon}</span>
              <h3>{section.title}</h3>
              <p>{section.detail}</p>
              <span className="card-more-link">Explore <span aria-hidden="true">→</span></span>
            </a>
          ))}
        </div>
      </section>
      <section className="healthcare-overview-section">
        <div className="overview-block-heading">
          <div><p className="eyebrow">A STARTING POINT</p><h2>Featured hospitals</h2></div>
          <a className="text-link" href={createRouteHash('hospitality', 'hospitals')}>View directory ↗</a>
        </div>
        <p className="healthcare-section-note">Examples only—not a ranking, endorsement, or complete list. Check each hospital’s official site for current services and access.</p>
        <div className="health-facility-grid">
          {healthcareFacilities.slice(0, 3).map((facility, index) => (
            <article className="health-facility-card" key={facility.id} style={{ '--card-index': Math.min(index, 10) }}>
              <span className="health-facility-icon" aria-hidden="true">✚</span>
              <p className="eyebrow">{facility.city} · {facility.region}</p>
              <h3>{facility.name}</h3>
              <p>{facility.type}</p>
              <a href={facility.website} target="_blank" rel="noreferrer">Visit official website <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function HospitalDirectory({ search, detailId }) {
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
      <PageHeading eyebrow="HEALTHCARE DIRECTORY" title="Hospitals" description="A small directory of established hospitals. Listings are not ranked or endorsed, and do not indicate live capacity or appointment availability." />
      <HealthcareDisclaimer />
      <DirectoryFilters cities={cities} city={city} onCityChange={setCity} label="Filter hospitals by city" />
      <div className="directory-summary"><strong>{facilities.length}</strong><span>listed facilities</span><span className="directory-summary-divider" /><span>Use the official websites to verify services and contact details</span></div>
      {facilities.length ? (
        <div className="health-facility-grid">
          {facilities.map((facility, index) => (
            <article className="health-facility-card" key={facility.id} style={{ '--card-index': Math.min(index, 10) }}>
              <span className="health-facility-icon" aria-hidden="true">✚</span>
              <p className="eyebrow">{facility.city} · {facility.region}</p>
              <h3>{facility.name}</h3>
              <p>{facility.type}</p>
              <a href={facility.website} target="_blank" rel="noreferrer">Visit official website <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      ) : <EmptyResults message={`No hospitals match “${search || city}”.`} href={createRouteHash('hospitality', 'hospitals')} />}
    </div>
  );
}

function DoctorDirectory({ search, detailId }) {
  const [city, setCity] = useState('All cities');
  const query = search.trim().toLowerCase();
  const cities = [...new Set(doctors.map((doctor) => doctor.city))].sort();
  const visibleDoctors = doctors.filter((doctor) =>
    (!detailId || doctor.id === detailId) &&
    (city === 'All cities' || doctor.city === city) &&
    `${doctor.name} ${doctor.specialty} ${doctor.city}`.toLowerCase().includes(query),
  );

  return (
    <div className="page-enter">
      <PageHeading eyebrow="SAMPLE PROVIDER PROFILES" title="Doctors by specialty" description="These fictional profiles demonstrate a directory layout. They are not real clinicians, referrals, or indicators of provider availability." />
      <HealthcareDisclaimer />
      <DirectoryFilters cities={cities} city={city} onCityChange={setCity} label="Filter doctors by city" />
      <div className="directory-summary"><strong>{visibleDoctors.length}</strong><span>sample profiles</span><span className="directory-summary-divider" /><span>Verify provider credentials independently before seeking care</span></div>
      {visibleDoctors.length ? (
        <div className="healthcare-info-grid">
          {visibleDoctors.map((doctor, index) => (
            <article className="healthcare-info-card" key={doctor.id} style={{ '--card-index': Math.min(index, 10) }}>
              <span className="healthcare-card-icon" aria-hidden="true">⚕</span>
              <p className="eyebrow">SAMPLE PROFILE · {doctor.city}</p>
              <h3>{doctor.name}</h3>
              <p className="healthcare-card-detail">{doctor.specialty}</p>
              <span className="healthcare-tag">Fictional demo listing</span>
            </article>
          ))}
        </div>
      ) : <EmptyResults message={`No sample doctors match “${search || city}”.`} href={createRouteHash('hospitality', 'doctors')} />}
    </div>
  );
}

function PharmacyDirectory({ search, detailId }) {
  const [city, setCity] = useState('All cities');
  const query = search.trim().toLowerCase();
  const cities = [...new Set(pharmacies.map((pharmacy) => pharmacy.city))].sort();
  const visiblePharmacies = pharmacies.filter((pharmacy) =>
    (!detailId || pharmacy.id === detailId) &&
    (city === 'All cities' || pharmacy.city === city) &&
    `${pharmacy.name} ${pharmacy.city}`.toLowerCase().includes(query),
  );

  return (
    <div className="page-enter">
      <PageHeading eyebrow="SAMPLE MEDICAL-SHOP LISTINGS" title="Pharmacies & medical shops" description="Example entries only; these are not verified shop locations. No medicine stock, prescription service, or opening hours are provided." />
      <HealthcareDisclaimer />
      <DirectoryFilters cities={cities} city={city} onCityChange={setCity} label="Filter pharmacies by city" />
      <div className="directory-summary"><strong>{visiblePharmacies.length}</strong><span>sample listings</span><span className="directory-summary-divider" /><span>Confirm a real shop and medicine availability directly</span></div>
      {visiblePharmacies.length ? (
        <div className="healthcare-info-grid">
          {visiblePharmacies.map((pharmacy, index) => (
            <article className="healthcare-info-card" key={pharmacy.id} style={{ '--card-index': Math.min(index, 10) }}>
              <span className="healthcare-card-icon" aria-hidden="true">▣</span>
              <p className="eyebrow">SAMPLE LISTING · {pharmacy.city}</p>
              <h3>{pharmacy.name}</h3>
              <p className="healthcare-card-detail">Location and business hours are not verified.</p>
              <span className="healthcare-tag">No live stock information</span>
            </article>
          ))}
        </div>
      ) : <EmptyResults message={`No sample pharmacies match “${search || city}”.`} href={createRouteHash('hospitality', 'pharmacies')} />}
    </div>
  );
}

function AppointmentPage({ appointments, onCreateAppointment }) {
  const [hospitalId, setHospitalId] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [timePreference, setTimePreference] = useState('');
  const specialties = [...new Set(doctors.map((doctor) => doctor.specialty))].sort();

  const submitRequest = (event) => {
    event.preventDefault();
    const hospital = healthcareFacilities.find((facility) => facility.id === hospitalId);
    onCreateAppointment({
      hospitalName: hospital?.name || 'No hospital preference',
      specialty,
      preferredDate,
      timePreference,
    });
    setHospitalId('');
    setSpecialty('');
    setPreferredDate('');
    setTimePreference('');
  };

  return (
    <div className="page-enter">
      <PageHeading eyebrow="LOCAL DEMO REQUEST" title="Appointment planning" description="Save a preference in this browser session. This does not contact a hospital, reserve a slot, or create a medical record." />
      <HealthcareDisclaimer />
      <section className="appointment-demo-panel">
        <div className="appointment-demo-copy">
          <p className="eyebrow">NO PERSONAL HEALTH DETAILS NEEDED</p>
          <h3>Plan a visit preference</h3>
          <p>Choose a hospital, specialty, date, and broad time preference. No information leaves this page, and the request is not sent or booked.</p>
        </div>
        <form className="appointment-demo-form" onSubmit={submitRequest}>
          <label>
            <span>Hospital preference</span>
            <select value={hospitalId} onChange={(event) => setHospitalId(event.target.value)}>
              <option value="">No hospital preference</option>
              {healthcareFacilities.map((facility) => <option value={facility.id} key={facility.id}>{facility.name} · {facility.city}</option>)}
            </select>
          </label>
          <label>
            <span>Specialty</span>
            <select value={specialty} onChange={(event) => setSpecialty(event.target.value)} required>
              <option value="">Choose a specialty</option>
              {specialties.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span>Preferred date</span>
            <input type="date" value={preferredDate} onChange={(event) => setPreferredDate(event.target.value)} required />
          </label>
          <label>
            <span>Time preference (not a live slot)</span>
            <select value={timePreference} onChange={(event) => setTimePreference(event.target.value)} required>
              <option value="">Choose a preference</option>
              <option>Morning</option>
              <option>Afternoon</option>
              <option>Evening</option>
            </select>
          </label>
          <button className="appointment-submit-button" type="submit">Save demo request <span aria-hidden="true">→</span></button>
        </form>
      </section>
      <section className="appointment-list-section">
        <div className="overview-block-heading"><div><p className="eyebrow">THIS SESSION ONLY</p><h2>Saved requests</h2></div></div>
        {appointments.length ? (
          <ul className="appointment-list">
            {appointments.map((appointment) => (
              <li key={appointment.id}>
                <span className="healthcare-card-icon" aria-hidden="true">▦</span>
                <span><strong>{appointment.specialty}</strong><small>{appointment.hospitalName} · {appointment.preferredDate} · {appointment.timePreference}</small></span>
                <span className="healthcare-tag">Not booked</span>
              </li>
            ))}
          </ul>
        ) : <p className="healthcare-section-note">No requests saved in this session.</p>}
      </section>
    </div>
  );
}

function TreatmentEstimates({ search, detailId }) {
  const query = search.trim().toLowerCase();
  const items = treatmentEstimates.filter((item) =>
    (!detailId || item.id === detailId) &&
    `${item.name} ${item.amount} ${item.duration}`.toLowerCase().includes(query),
  );

  return (
    <div className="page-enter">
      <PageHeading eyebrow="ILLUSTRATIVE ESTIMATES" title="Treatment costs & visit times" description="These broad sample ranges are for planning context only. They are not current quotations, treatment recommendations, or guaranteed appointment durations." />
      <HealthcareDisclaimer />
      <div className="directory-summary"><strong>{items.length}</strong><span>sample service ranges</span><span className="directory-summary-divider" /><span>Actual costs and time vary by city, provider, tests, and individual needs</span></div>
      {items.length ? (
        <div className="healthcare-info-grid treatment-estimate-grid">
          {items.map((item, index) => (
            <article className="healthcare-info-card treatment-estimate-card" key={item.id} style={{ '--card-index': Math.min(index, 10) }}>
              <span className="healthcare-card-icon" aria-hidden="true">₹</span>
              <h3>{item.name}</h3>
              <div className="treatment-estimate-facts"><span><small>Illustrative range</small><strong>{item.amount}</strong></span><span><small>Typical time</small><strong>{item.duration}</strong></span></div>
              <span className="healthcare-tag">Estimate only · confirm with provider</span>
            </article>
          ))}
        </div>
      ) : <EmptyResults message={`No sample estimates match “${search}”.`} href={createRouteHash('hospitality', 'treatments')} />}
    </div>
  );
}

function CareTopics({ search, detailId }) {
  const query = search.trim().toLowerCase();
  const topics = careTopics.filter((topic) =>
    (!detailId || topic.id === detailId) &&
    `${topic.name} ${topic.specialty} ${topic.description}`.toLowerCase().includes(query),
  );

  return (
    <div className="page-enter">
      <PageHeading eyebrow="EDUCATIONAL NAVIGATION" title="Conditions & care topics" description="Browse general topics to help prepare questions for a clinician. This page cannot assess symptoms, provide a diagnosis, or recommend treatment." />
      <HealthcareDisclaimer />
      <div className="directory-summary"><strong>{topics.length}</strong><span>information topics</span><span className="directory-summary-divider" /><span>Only a qualified clinician can assess and diagnose a condition</span></div>
      {topics.length ? (
        <div className="healthcare-info-grid">
          {topics.map((topic, index) => (
            <article className="healthcare-info-card care-topic-card" key={topic.id} style={{ '--card-index': Math.min(index, 10) }}>
              <span className="healthcare-card-icon" aria-hidden="true">＋</span>
              <h3>{topic.name}</h3>
              <p className="healthcare-card-detail"><strong>Possible starting point:</strong> {topic.specialty}</p>
              <p>{topic.description}</p>
            </article>
          ))}
        </div>
      ) : <EmptyResults message={`No care topics match “${search}”.`} href={createRouteHash('hospitality', 'conditions')} />}
    </div>
  );
}

function HealthcareContent({ page, detailId, search, appointments, onCreateAppointment }) {
  switch (page) {
    case 'overview':
      return <HealthcareOverview />;
    case 'hospitals':
      return <HospitalDirectory search={search} detailId={detailId} />;
    case 'doctors':
      return <DoctorDirectory search={search} detailId={detailId} />;
    case 'pharmacies':
      return <PharmacyDirectory search={search} detailId={detailId} />;
    case 'appointments':
      return <AppointmentPage appointments={appointments} onCreateAppointment={onCreateAppointment} />;
    case 'treatments':
      return <TreatmentEstimates search={search} detailId={detailId} />;
    case 'conditions':
      return <CareTopics search={search} detailId={detailId} />;
    default:
      return <EmptyResults message="We couldn't find that healthcare page." href={createRouteHash('hospitality', 'overview')} />;
  }
}

export default HealthcareContent;
