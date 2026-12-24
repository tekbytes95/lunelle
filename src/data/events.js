import courtyard from '../assets/images/hero.jpg';
import garden from '../assets/images/g-3.jpg';
import longTable from '../assets/images/g-2.jpg';
import spritz from '../assets/images/g-1.jpg';
import dining from '../assets/images/g-4.jpg';
import pastries from '../assets/images/g-5.jpg';
import latte from '../assets/images/menu-coffee.jpg';
import dessert from '../assets/images/menu-dessert.jpg';
import pasta from '../assets/images/menu-pasta.jpg';
import chef from '../assets/images/chef.jpg';

// Photos the admin demo can pick from (the real version uploads straight to Sanity)
export const photoLibrary = [
  { id: 'courtyard', label: 'The courtyard', src: courtyard },
  { id: 'garden', label: 'Garden table', src: garden },
  { id: 'long-table', label: 'Long table', src: longTable },
  { id: 'spritz', label: 'Garden drinks', src: spritz },
  { id: 'dining', label: 'Dining room', src: dining },
  { id: 'pastries', label: 'Pastries & coffee', src: pastries },
  { id: 'latte', label: 'Latte art', src: latte },
  { id: 'dessert', label: 'Artisan dessert', src: dessert },
  { id: 'pasta', label: 'Pasta', src: pasta },
  { id: 'chef', label: 'Our chef', src: chef },
];

export const venueOptions = ['The courtyard', 'Garden tables', 'Dining room', 'All of Cafe Lunelle'];

/** Shift today's date by n days → YYYY-MM-DD, so the demo always has both upcoming and past events. */
const offset = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  const pad = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

/*
  SAMPLE events for the demo only — the client replaces these from the admin page.
  `photos` is a list: upcoming events keep one photo, events that have happened can keep many.
*/
export const sampleEvents = [
  {
    id: 's1', title: 'Latte art morning', date: offset(8), time: '9:00 AM', venue: 'The courtyard',
    description: 'Watch our baristas pour, then try a rosetta of your own over fresh pastries.',
    photos: ['latte'],
  },
  {
    id: 's2', title: 'Garden supper evening', date: offset(15), time: '7:30 PM', venue: 'Garden tables',
    description: 'A slow, seasonal supper under the trees, with dishes chosen by our chef.',
    photos: ['garden'],
  },
  {
    id: 's3', title: 'New Year brunch', date: offset(27), time: '11:00 AM', venue: 'All of Cafe Lunelle',
    description: 'Start the year with a long, easy brunch with family and friends.',
    photos: ['long-table'],
  },
  {
    id: 's4', title: 'Chef’s tasting table', date: offset(-10), time: '7:00 PM', venue: 'Dining room',
    description: 'Five small courses from our kitchen, from pasta to a hazelnut dessert.',
    photos: ['chef', 'pasta', 'dessert', 'dining'],
  },
  {
    id: 's5', title: 'Weekend pastry pop-up', date: offset(-24), time: '10:00 AM', venue: 'The courtyard',
    description: 'Croissants, danishes and pour-over coffee in the courtyard.',
    photos: ['pastries', 'courtyard', 'spritz'],
  },
];
