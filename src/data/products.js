import heroImage from '../assets/bunora-hero.jpg'
import burgerMealImage from '../assets/bunora-burger-meal.jpg'
import chickenSandwichImage from '../assets/bunora-chicken-sandwich.jpg'
import chickenMealImage from '../assets/bunora-chicken-meal.jpg'
import nachosImage from '../assets/bunora-nachos.jpg'
import sidesImage from '../assets/bunora-sides.jpg'
import saucesImage from '../assets/bunora-sauces.jpg'
import dessertImage from '../assets/bunora-dessert.jpg'
import drinkImage from '../assets/bunora-drink.jpg'

export const featuredProduct = {
  id: 'bunora-double-stack',
  name: 'Bunora Double Stack',
  category: 'burgers',
  description:
    'Two flame-grilled beef patties, melted cheddar, crisp pickles, and our signature sauce on a toasted bun.',
  price: 249,
  originalPrice: 329,
  currency: 'EGP',
  image: heroImage,
  isOffer: true,
}

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'offers', label: 'Offers' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'burger-meals', label: 'Burger Meals' },
  { id: 'chicken', label: 'Chicken' },
  { id: 'chicken-meals', label: 'Chicken Meals' },
  { id: 'nachos', label: 'Nachos' },
  { id: 'sides', label: 'Sides' },
  { id: 'sauces', label: 'Sauces' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks' },
]

const crispyChickenSandwich = {
  id: 'crispy-chicken-sandwich',
  name: 'Crispy Chicken Sandwich',
  category: 'chicken',
  description:
    'Crunchy chicken, cool lettuce, and house mayo in a toasted bun.',
  price: 189,
  originalPrice: null,
  currency: 'EGP',
  image: chickenSandwichImage,
  isOffer: false,
}

const loadedNachos = {
  id: 'loaded-nachos',
  name: 'Loaded Nachos',
  category: 'nachos',
  description:
    'Crunchy tortilla chips topped with melted cheese and fresh salsa.',
  price: 159,
  originalPrice: null,
  currency: 'EGP',
  image: nachosImage,
  isOffer: false,
}

export const products = [
  featuredProduct,
  crispyChickenSandwich,
  {
    id: 'classic-burger-meal',
    name: 'Classic Burger Meal',
    category: 'burger-meals',
    description:
      'A classic beef burger served with golden fries and a chilled drink.',
    price: 329,
    originalPrice: null,
    currency: 'EGP',
    image: burgerMealImage,
    isOffer: false,
  },
  {
    id: 'crispy-chicken-meal',
    name: 'Crispy Chicken Meal',
    category: 'chicken-meals',
    description:
      'Crispy chicken pieces with seasoned fries and your choice of dip.',
    price: 349,
    originalPrice: null,
    currency: 'EGP',
    image: chickenMealImage,
    isOffer: false,
  },
  loadedNachos,
  {
    id: 'golden-fries',
    name: 'Golden Fries',
    category: 'sides',
    description: 'Crispy, golden fries with a pinch of our house seasoning.',
    price: 79,
    originalPrice: null,
    currency: 'EGP',
    image: sidesImage,
    isOffer: false,
  },
  {
    id: 'bunora-house-sauce',
    name: 'Bunora House Sauce',
    category: 'sauces',
    description: 'A creamy, tangy dip made to pair with every bite.',
    price: 25,
    originalPrice: null,
    currency: 'EGP',
    image: saucesImage,
    isOffer: false,
  },
  {
    id: 'chocolate-brownie',
    name: 'Chocolate Brownie',
    category: 'desserts',
    description: 'A rich, fudgy chocolate brownie baked fresh.',
    price: 89,
    originalPrice: null,
    currency: 'EGP',
    image: dessertImage,
    isOffer: false,
  },
  {
    id: 'fresh-lemonade',
    name: 'Fresh Lemonade',
    category: 'drinks',
    description: 'Freshly squeezed lemons, a little sweetness, and plenty of ice.',
    price: 59,
    originalPrice: null,
    currency: 'EGP',
    image: drinkImage,
    isOffer: false,
  },
]

export const featuredOffer = {
  id: 'crispy-chicken-nachos-combo',
  name: 'Crispy Chicken Sandwich + Loaded Nachos Combo',
  description:
    'One Crispy Chicken Sandwich and one serving of Loaded Nachos.',
  price: 250,
  originalPrice: 350,
  currency: 'EGP',
  items: [
    { product: crispyChickenSandwich, quantity: 1 },
    { product: loadedNachos, quantity: 1 },
  ],
}
