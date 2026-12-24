import breakfast from '../assets/images/menu-breakfast.jpg';
import coffee from '../assets/images/menu-coffee.jpg';
import dessert from '../assets/images/menu-dessert.jpg';
import pasta from '../assets/images/menu-pasta.jpg';
import salad from '../assets/images/menu-salad.jpg';
import chocolate from '../assets/images/menu-chocolate.jpg';
import cafe from '../assets/images/hero.jpg';
import g1 from '../assets/images/g-1.jpg';
import g2 from '../assets/images/g-2.jpg';
import g3 from '../assets/images/g-3.jpg';
import g4 from '../assets/images/g-4.jpg';
import g5 from '../assets/images/g-5.jpg';

/** Why choose Cafe Lunelle */
export const features = [
  { title: 'Fresh Ingredients', text: 'We believe great food begins with quality ingredients, carefully selected for every dish.' },
  { title: 'Expert Chefs', text: 'Every creation reflects passion, creativity and attention to detail.' },
  { title: 'Warm Hospitality', text: 'We welcome every guest with genuine care and a memorable experience.' },
  { title: 'Beautiful Ambience', text: 'Enjoy delicious food in a comfortable and thoughtfully designed atmosphere.' },
];

/** Featured menu */
export const menu = [
  { tag: 'Breakfast', name: 'Signature Breakfast', text: 'A delightful start to your day with fresh flavours.', img: breakfast },
  { tag: 'Beverages', name: 'Freshly Brewed Coffee', text: 'Rich aroma and perfectly balanced coffee.', img: coffee },
  { tag: 'Desserts', name: 'Artisan Dessert', text: 'A sweet creation made for special moments.', img: dessert },
  { tag: 'Main Course', name: 'Delicious Pasta', text: 'A comforting classic with delicious flavours.', img: pasta },
  { tag: 'Healthy Choices', name: 'Fresh Garden Salad', text: 'Fresh ingredients coming together beautifully.', img: salad },
  { tag: 'Desserts', name: 'Chocolate Delight', text: 'A rich and indulgent treat for chocolate lovers.', img: chocolate },
];

/** Moments at Lunelle */
export const gallery = [
  { img: cafe, alt: 'The Cafe Lunelle courtyard with wooden chairs, round tables and a young tree' },
  { img: g1, alt: 'A baked dish with toast, an orange spritz and a cooler on a wooden garden table' },
  { img: g2, alt: 'A long wooden table with cane chairs set beside the bar, seen through leaves' },
  { img: g3, alt: 'A garden table laid with wine glasses among palms and tropical plants' },
  { img: g4, alt: 'A sunlit dining room with round tables and tall windows' },
  { img: g5, alt: 'Croissants, a danish and coffee on a round wooden table as tea is poured' },
];

/** Sample guest words from the original site — replace with real reviews before launch. */
export const testimonials = [
  { quote: 'A beautiful place with a lovely atmosphere. The food was delicious and the overall experience was wonderful.', name: 'Sarah M.', role: 'Happy customer' },
  { quote: 'Absolutely loved the experience! Great flavours, welcoming staff and a beautiful ambience.', name: 'Daniel R.', role: 'Regular customer' },
  { quote: 'One of those places you want to visit again. Everything felt special, from the food to the hospitality.', name: 'Emily K.', role: 'Happy customer' },
];
