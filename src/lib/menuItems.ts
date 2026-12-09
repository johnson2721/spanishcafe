export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  unit?: string;
}

/**
 * Locally hosted photos live in `public/images/menu`. They need the deployment
 * base path on GitHub Pages (`/spanishcafe`), which is empty everywhere else.
 */
const ASSET_BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Bump this whenever a photo in `public/images/menu` is replaced, so browsers
 * fetch the new picture instead of showing the one they cached.
 */
const ASSET_VERSION = "5";

const localImage = (file: string) =>
  `${ASSET_BASE}/images/menu/${file}?v=${ASSET_VERSION}`;

export const menuItems: MenuItem[] = [
  /* ------------------------------------------------------------- beverages */
  {
    id: "tea",
    name: "Tea",
    description: "Fresh hot tea prepared with premium milk.",
    price: 30,
    category: "Beverages",
        image: localImage("tea.jpg"),
  },
  {
    id: "uji",
    name: "Uji (Porridge)",
    description: "Warm millet porridge — smooth, filling and lightly sweetened.",
    price: 30,
    category: "Beverages",
    image: localImage("uji.jpg"),
    unit: "cup",
  },
  {
    id: "milk_cup",
    name: "Milk (Cup)",
    description: "Fresh whole milk served in a cup.",
    price: 40,
    category: "Beverages",
        image: localImage("milk-cup.jpg"),
    unit: "cup",
  },
  {
    id: "milk_litre",
    name: "Milk (Litre)",
    description: "Fresh whole milk, one full litre.",
    price: 60,
    category: "Beverages",
        image: localImage("milk-litre.jpg"),
    unit: "litre",
  },
  {
    id: "mala",
    name: "Mala",
    description: "Fresh sour milk, a Kenyan fermented dairy delight.",
    price: 40,
    category: "Beverages",
    image: localImage("mala.jpg"),
    unit: "cup",
  },

  /* ---------------------------------------------------------------- snacks */
  {
    id: "mandazi",
    name: "Mandazi",
    description: "Fresh soft mandazi, perfectly fried to golden perfection.",
    price: 20,
    category: "Snacks",
        image: localImage("mandazi.jpg"),
  },
  {
    id: "chips",
    name: "Chips",
    description: "Golden crispy fries, seasoned to perfection.",
    price: 100,
    category: "Snacks",
        image: localImage("chips.jpg"),
  },

  /* ----------------------------------------------------------- main course */
  {
    id: "ugali",
    name: "Ugali",
    description: "Freshly prepared maize meal, a Kenyan staple.",
    price: 40,
    category: "Main Course",
        image: localImage("ugali.jpg"),
  },
  {
    id: "ugali_mara",
    name: "Ugali Mara",
    description: "A generous, hearty serving of freshly cooked ugali.",
    price: 80,
    category: "Main Course",
    image: localImage("ugali-mara.jpg"),
  },
  {
    id: "ugali_kienyeji",
    name: "Ugali Kienyeji (Managu)",
    description: "Ugali served with traditional managu (African nightshade) greens.",
    price: 100,
    category: "Main Course",
    image: localImage("ugali-kienyeji.jpg"),
  },
  {
    id: "beans",
    name: "Beans",
    description: "Delicious beans cooked to perfection with spices.",
    price: 80,
    category: "Main Course",
        image: localImage("beans.jpg"),
  },
  {
    id: "dengu",
    name: "Dengu (Green Grams)",
    description: "Slow-cooked ndengu in a rich tomato and onion sauce.",
    price: 80,
    category: "Main Course",
    image: localImage("dengu.jpg"),
  },
  {
    id: "minji_mix",
    name: "Minji Mix",
    description: "Delicious green peas mix, hearty and filling.",
    price: 100,
    category: "Main Course",
        image: localImage("minji-mix.jpg"),
  },
  {
    id: "githeri_mix",
    name: "Githeri Mix",
    description: "Traditional Kenyan githeri, nutritious and satisfying.",
    price: 60,
    category: "Main Course",
        image: localImage("githeri-mix.jpg"),
  },
  {
    id: "mukimo",
    name: "Mukimo",
    description: "Mashed potatoes with green vegetables and corn.",
    price: 80,
    category: "Main Course",
    image: localImage("mukimo.jpg"),
  },

  /* ------------------------------------------------------------ vegetables */
  {
    id: "sukuma_wiki",
    name: "Sukuma Wiki",
    description: "Fresh vegetables cooked with onions and seasoning.",
    price: 50,
    category: "Vegetables",
        image: localImage("sukuma-wiki.jpg"),
  },

  /* ----------------------------------------------------------------- bread */
  {
    id: "chapati",
    name: "Chapati",
    description: "Soft layered chapati, freshly made from scratch.",
    price: 30,
    category: "Bread",
        image: localImage("chapati.jpg"),
  },

  /* --------------------------------------------------------------- protein */
  {
    id: "eggs",
    name: "Eggs",
    description: "Fresh farm eggs, cooked your way.",
    price: 80,
    category: "Protein",
        image: localImage("eggs.jpg"),
    unit: "each",
  },
  {
    id: "kienyeji_eggs",
    name: "Kienyeji Eggs",
    description: "Organic village (free-range) eggs, fried fresh to order.",
    price: 100,
    category: "Protein",
        image: localImage("kienyeji-eggs.jpg"),
    unit: "each",
  },
];

export const categories = [...new Set(menuItems.map((item) => item.category))];
