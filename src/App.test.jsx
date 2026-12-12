import { beforeEach, expect, test } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { destinations, festivals, foodExperiences } from './data/travelData';
import { careTopics, doctors, pharmacies, treatmentEstimates } from './data/healthcareData';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

test('opens a focused travel landing page instead of rendering every module at once', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /a thousand stories/i })).toBeDefined();
  expect(screen.getByRole('heading', { name: /which way will india take you/i })).toBeDefined();
  expect(screen.getByRole('heading', { name: 'India’s map' })).toBeDefined();
  expect(screen.getByRole('combobox', { name: 'Starting city' }).value).toBe('delhi');
  expect(screen.getByRole('combobox', { name: 'Destination city' }).value).toBe('varanasi');
  expect(screen.queryByRole('heading', { name: /a year of hindu festivals/i })).toBeNull();
  expect(screen.queryByRole('heading', { name: /getting around india/i })).toBeNull();
});

test('includes 100 demo healthcare records across four separate catalogues', () => {
  const collections = [doctors, pharmacies, treatmentEstimates, careTopics];

  expect(collections.reduce((total, collection) => total + collection.length, 0)).toBe(100);
  for (const collection of collections) {
    expect(new Set(collection.map((item) => item.id)).size).toBe(collection.length);
  }
  expect(doctors.every((doctor) => doctor.isSample)).toBe(true);
  expect(pharmacies.every((pharmacy) => pharmacy.isSample)).toBe(true);
});

test('updates the India map and direct distance when a destination changes', async () => {
  const user = userEvent.setup();
  render(<App />);

  const destinationSelect = screen.getByRole('combobox', { name: 'Destination city' });
  await user.selectOptions(destinationSelect, 'goa');

  expect(screen.getByRole('img', { name: 'Map of India showing the route from Delhi to Goa' })).toBeDefined();
  expect(screen.getByText('1,514 km')).toBeDefined();
  expect(screen.getByText(/actual road and rail routes vary/i)).toBeDefined();
});

test('opens destination pages with more detail and browser-addressable routes', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('link', { name: /places to explore/i }));
  expect(await screen.findByRole('heading', { name: /find your kind of india/i })).toBeDefined();
  expect(window.location.hash).toBe('#/travel/destinations');

  await user.click(screen.getByRole('link', { name: /view jaipur travel guide/i }));
  expect(await screen.findByText('Amber Fort and the old city')).toBeDefined();
  expect(screen.getByRole('heading', { name: 'Jaipur' })).toBeDefined();
  expect(screen.queryByRole('heading', { name: /find your kind of india/i })).toBeNull();
});

test('shows a credited Ganga Aarti photo for Varanasi', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('link', { name: 'View Varanasi travel guide' }));

  expect(
    (await screen.findByRole('img', { name: 'Evening Ganga Aarti ceremony on the ghats of Varanasi' })).getAttribute('src'),
  ).toBe('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Ganga_Aarti_at_Varanasi_in_the_evening.jpg/960px-Ganga_Aarti_at_Varanasi_in_the_evening.jpg');
  expect(screen.getByRole('link', { name: /photo: vimalinarc · cc by-sa 4.0/i }).getAttribute('href')).toBe(
    'https://commons.wikimedia.org/wiki/File:Ganga_Aarti_at_Varanasi_in_the_evening.jpg',
  );
});

test('shows festival images and opens a dedicated festival detail page', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('link', { name: /festivals & culture/i }));
  expect(await screen.findByRole('heading', { name: /a year of festivals & culture/i })).toBeDefined();
  expect(screen.getByRole('img', { name: 'Holi celebration and cultural traditions in Across India' })).toBeDefined();

  await user.click(screen.getByRole('link', { name: /read about holi/i }));
  expect(await screen.findByText(/dates, public events and visitor access can change/i)).toBeDefined();
  expect(screen.getByRole('heading', { name: 'Holi', level: 2 })).toBeDefined();
  expect(screen.queryByRole('heading', { name: /a year of festivals & culture/i })).toBeNull();
});

test('switches between separate travel and healthcare workspaces', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: /switch to healthcare/i }));
  expect(await screen.findByRole('heading', { level: 2, name: /healthcare, made easier/i })).toBeDefined();
  expect(screen.getByRole('navigation', { name: 'Healthcare navigation' })).toBeDefined();
  expect(screen.queryByRole('heading', { name: /which way will india take you/i })).toBeNull();

  await user.click(screen.getByRole('button', { name: /switch to travel/i }));
  expect(await screen.findByRole('heading', { name: /which way will india take you/i })).toBeDefined();
  expect(screen.queryByRole('heading', { name: /healthcare, made easier/i })).toBeNull();
});

test('filters hospital examples by city without presenting a best-hospital ranking', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: /switch to healthcare/i }));
  await user.click(within(screen.getByRole('navigation', { name: 'Healthcare navigation' })).getByRole('link', { name: 'Hospitals' }));
  await user.selectOptions(await screen.findByRole('combobox', { name: 'Filter hospitals by city' }), 'Mumbai');
  expect(await screen.findByRole('heading', { name: 'Tata Memorial Hospital' })).toBeDefined();
  expect(screen.queryByRole('heading', { name: /All India Institute of Medical Sciences/i })).toBeNull();
  expect(screen.getByText(/not ranked or endorsed/i)).toBeDefined();
});

test('saves a local appointment preference without claiming a booking', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: /switch to healthcare/i }));
  await user.click(within(screen.getByRole('navigation', { name: 'Healthcare navigation' })).getByRole('link', { name: 'Appointments' }));
  await user.selectOptions(await screen.findByRole('combobox', { name: 'Specialty' }), 'Cardiology');
  await user.type(screen.getByLabelText('Preferred date'), '2026-09-10');
  await user.selectOptions(screen.getByRole('combobox', { name: /time preference/i }), 'Morning');
  await user.click(screen.getByRole('button', { name: /save demo request/i }));

  expect(await screen.findByText(/no appointment was booked/i)).toBeDefined();
  expect(screen.getByText('Cardiology', { selector: 'strong' })).toBeDefined();
  expect(screen.getByText(/Not booked/)).toBeDefined();
  expect(screen.getByText(/does not contact a hospital/i)).toBeDefined();
});

test('converts an entered amount on the dedicated currency page', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('link', { name: /currency guide/i }));
  await user.clear(await screen.findByRole('spinbutton', { name: /amount to convert/i }));
  await user.type(screen.getByRole('spinbutton', { name: /amount to convert/i }), '50');
  expect(screen.getByLabelText(/converted amount/i).textContent).toMatch(/4,175/);

  await user.selectOptions(screen.getByRole('combobox', { name: /currency to convert to/i }), 'EUR');
  expect(screen.getByLabelText(/converted amount/i).textContent).toMatch(/46\.30/);
});

test('searches across travel and healthcare and opens matching directory entries', async () => {
  const user = userEvent.setup();
  render(<App />);
  const search = screen.getByRole('combobox', { name: 'Search India' });

  await user.type(search, 'Holi');
  await user.keyboard('{ArrowDown}{Enter}');
  expect(await screen.findByRole('heading', { name: 'Holi', level: 2 })).toBeDefined();
  expect(window.location.hash).toBe('#/travel/festival/holi');

  await user.click(screen.getByRole('button', { name: /switch to healthcare/i }));
  await user.selectOptions(screen.getByRole('combobox', { name: 'Search category' }), 'hospitals');
  await user.type(screen.getByRole('combobox', { name: 'Search India' }), 'Tata Memorial');
  await user.click(await screen.findByRole('option', { name: /Tata Memorial Hospital/ }));
  expect(await screen.findByRole('heading', { name: 'Tata Memorial Hospital' })).toBeDefined();
  expect(window.location.hash).toBe('#/hospitality/hospitals/tata-memorial-mumbai');
});

test('supports the account preview and password confirmation on sign up', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('link', { name: 'Sign up' }));
  expect(await screen.findByRole('heading', { name: /create your account/i })).toBeDefined();
  await user.type(screen.getByLabelText('Your name'), 'Kartik');
  await user.type(screen.getByLabelText('Email address'), 'kartik@example.com');
  await user.type(screen.getByLabelText('Password'), 'travel-pass-123');
  await user.type(screen.getByLabelText('Confirm password'), 'different-pass');
  await user.click(screen.getByRole('button', { name: /create account/i }));
  expect((await screen.findByRole('alert')).textContent).toMatch(/passwords do not match/i);

  await user.clear(screen.getByLabelText('Confirm password'));
  await user.type(screen.getByLabelText('Confirm password'), 'travel-pass-123');
  await user.click(screen.getByRole('button', { name: /create account/i }));
  expect(await screen.findByRole('heading', { name: 'Namaste, Kartik' })).toBeDefined();
  expect(screen.queryByText(/Alex Morgan/i)).toBeNull();
});

test('signs in through the local preview form', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('link', { name: 'Log in' }));
  expect(await screen.findByRole('heading', { name: /sign in to saffron & sage/i })).toBeDefined();
  await user.type(screen.getByLabelText('Email address'), 'kartik@example.com');
  await user.type(screen.getByLabelText('Password'), 'travel-pass-123');
  await user.click(screen.getByRole('button', { name: /sign in/i }));
  expect(await screen.findByRole('heading', { name: 'Namaste, Kartik' })).toBeDefined();
});

test('offers a manually controlled featured-image carousel', async () => {
  const user = userEvent.setup();
  render(<App />);
  expect(screen.getByRole('region', { name: 'Featured India travel stories' })).toBeDefined();

  await user.click(screen.getByRole('button', { name: 'Next image' }));
  expect(await screen.findByRole('heading', { name: /follow the festival calendar/i })).toBeDefined();
  await user.click(screen.getByRole('button', { name: 'Show image 4: Find your kind of India.' }));
  expect(await screen.findByRole('heading', { name: /find your kind of india/i })).toBeDefined();
});

test('browses sacred-site guides and handles destinations without sample ratings', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('link', { name: 'Sacred sites' }));
  expect(await screen.findByRole('heading', { name: 'Sacred sites across India' })).toBeDefined();
  expect(screen.getByRole('link', { name: /view ayodhya travel guide/i })).toBeDefined();
  await user.click(screen.getByRole('link', { name: /view ayodhya travel guide/i }));
  expect(await screen.findByRole('heading', { name: 'Ayodhya', level: 2 })).toBeDefined();
  expect(screen.getByText(/temple access, opening times and visitor expectations can change/i)).toBeDefined();
  expect(screen.queryByText(/traveller rating/i)).toBeNull();
});

test('filters regional food and shows specialties in experience details', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('link', { name: /food experiences/i }));
  await user.selectOptions(await screen.findByRole('combobox', { name: 'Filter food by region' }), 'South India');
  expect(await screen.findByRole('heading', { name: /chennai tiffin & filter coffee/i })).toBeDefined();
  expect(screen.queryByRole('heading', { name: /bengali sweets/i })).toBeNull();
  await user.click(screen.getByRole('link', { name: /chennai tiffin & filter coffee/i }));
  expect(await screen.findByText('Idli')).toBeDefined();
  expect(screen.getByText('Dosa')).toBeDefined();
});

test('keeps travel wellbeing separate from the healthcare provider directory', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('link', { name: 'Travel wellbeing' }));
  expect(await screen.findByRole('heading', { name: 'Health while traveling' })).toBeDefined();
  expect(screen.getByRole('link', { name: 'Call 112' })).toBeDefined();
  expect(screen.queryByRole('combobox', { name: 'Filter hospitals by city' })).toBeNull();
  expect(screen.queryByRole('heading', { name: 'Tata Memorial Hospital' })).toBeNull();
  await user.click(screen.getByRole('link', { name: /open the healthcare workspace/i }));
  expect(await screen.findByRole('heading', { name: 'Hospitals' })).toBeDefined();
});

test('labels cost ranges as illustrative and avoids diagnosing care topics', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: /switch to healthcare/i }));
  await user.click(within(screen.getByRole('navigation', { name: 'Healthcare navigation' })).getByRole('link', { name: 'Cost & duration' }));
  expect(await screen.findByRole('heading', { level: 2, name: 'Treatment costs & visit times' })).toBeDefined();
  expect(screen.getByText(/not current quotations/i)).toBeDefined();
  expect(screen.getByText('₹4,000–₹15,000')).toBeDefined();

  await user.click(within(screen.getByRole('navigation', { name: 'Healthcare navigation' })).getByRole('link', { name: 'Conditions & care topics' }));
  expect(await screen.findByRole('heading', { level: 2, name: 'Conditions & care topics' })).toBeDefined();
  expect(screen.getByText(/cannot assess symptoms, provide a diagnosis/i)).toBeDefined();
  expect(screen.getByText(/Only a qualified clinician can assess and diagnose/i)).toBeDefined();
});
