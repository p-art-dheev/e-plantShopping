import snakePlant from '../assets/plants/snake-plant.svg';
import spiderPlant from '../assets/plants/spider-plant.svg';
import peaceLily from '../assets/plants/peace-lily.svg';
import lavender from '../assets/plants/lavender.svg';
import rosemary from '../assets/plants/rosemary.svg';
import jasmine from '../assets/plants/jasmine.svg';
import succulent from '../assets/plants/succulent.svg';
import cactus from '../assets/plants/cactus.svg';
import zzPlant from '../assets/plants/zz-plant.svg';

const plantCategories = [
  {
    category: 'Air-Purifying Plants',
    blurb: 'Natural filters that quietly clean the air while you sleep, work, and live.',
    plants: [
      {
        id: 'snake-plant',
        name: 'Snake Plant',
        price: 18.99,
        image: snakePlant,
        description: 'Upright, sculptural leaves that thrive on neglect.',
      },
      {
        id: 'spider-plant',
        name: 'Spider Plant',
        price: 14.5,
        image: spiderPlant,
        description: 'Arching striped leaves that send out playful little plantlets.',
      },
      {
        id: 'peace-lily',
        name: 'Peace Lily',
        price: 21.0,
        image: peaceLily,
        description: 'Glossy leaves and soft white blooms, even in low light.',
      },
    ],
  },
  {
    category: 'Aromatic Herbs',
    blurb: 'Fragrant, edible, and endlessly useful on a sunny windowsill.',
    plants: [
      {
        id: 'lavender',
        name: 'Lavender',
        price: 16.25,
        image: lavender,
        description: 'Silvery stems topped with calming purple blooms.',
      },
      {
        id: 'rosemary',
        name: 'Rosemary',
        price: 12.75,
        image: rosemary,
        description: 'Piney, fragrant sprigs perfect for the kitchen counter.',
      },
      {
        id: 'jasmine',
        name: 'Jasmine',
        price: 19.99,
        image: jasmine,
        description: 'A climbing vine with a heady, sweet evening scent.',
      },
    ],
  },
  {
    category: 'Low-Maintenance Succulents',
    blurb: 'Drought-tolerant companions for the busiest of plant parents.',
    plants: [
      {
        id: 'echeveria-succulent',
        name: 'Echeveria Succulent',
        price: 9.5,
        image: succulent,
        description: 'A tidy rosette of dusty blue-green leaves.',
      },
      {
        id: 'desert-cactus',
        name: 'Desert Cactus',
        price: 11.0,
        image: cactus,
        description: 'A cheerful columnar cactus that blooms once a year.',
      },
      {
        id: 'zz-plant',
        name: 'ZZ Plant',
        price: 23.5,
        image: zzPlant,
        description: 'Waxy, dark-green leaflets that forgive almost any schedule.',
      },
    ],
  },
];

export default plantCategories;
