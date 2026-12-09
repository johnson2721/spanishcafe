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
const localImage = (file: string) => `${ASSET_BASE}/images/menu/${file}`;

export const menuItems: MenuItem[] = [
  /* ------------------------------------------------------------- beverages */
  {
    id: "tea",
    name: "Tea",
    description: "Fresh hot tea prepared with premium milk.",
    price: 30,
    category: "Beverages",
    image: "https://images.pexels.com/photos/8696759/pexels-photo-8696759.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "uji",
    name: "Uji",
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
    image: "https://images.pexels.com/photos/19378972/pexels-photo-19378972.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    unit: "cup",
  },
  {
    id: "milk_litre",
    name: "Milk (Litre)",
    description: "Fresh whole milk, one full litre.",
    price: 60,
    category: "Beverages",
    image: "https://images.pexels.com/photos/19378972/pexels-photo-19378972.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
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
    image: "https://images.pexels.com/photos/20067069/pexels-photo-20067069.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    id: "chips",
    name: "Chips",
    description: "Golden crispy fries, seasoned to perfection.",
    price: 100,
    category: "Snacks",
    image: "https://images.pexels.com/photos/5041473/pexels-photo-5041473.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },

  /* ----------------------------------------------------------- main course */
  {
    id: "ugali",
    name: "Ugali",
    description: "Freshly prepared maize meal, a Kenyan staple.",
    price: 40,
    category: "Main Course",
    image: "https://images.pexels.com/photos/17486836/pexels-photo-17486836.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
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
    image: "https://images.pexels.com/photos/32612769/pexels-photo-32612769.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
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
    price: 70,
    category: "Main Course",
    image: "https://images.pexels.com/photos/32986452/pexels-photo-32986452.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "githeri_mix",
    name: "Githeri Mix",
    description: "Traditional Kenyan githeri, nutritious and satisfying.",
    price: 60,
    category: "Main Course",
    image: "https://images.pexels.com/photos/32986467/pexels-photo-32986467.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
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
    image: "https://images.pexels.com/photos/17486827/pexels-photo-17486827.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },

  /* ----------------------------------------------------------------- bread */
  {
    id: "chapati",
    name: "Chapati",
    description: "Soft layered chapati, freshly made from scratch.",
    price: 30,
    category: "Bread",
    image: "https://images.pexels.com/photos/20434734/pexels-photo-20434734.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },

  /* --------------------------------------------------------------- protein */
  {
    id: "eggs",
    name: "Eggs",
    description: "Fresh farm eggs, cooked your way.",
    price: 80,
    category: "Protein",
    image: "https://images.pexels.com/photos/33489605/pexels-photo-33489605.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    unit: "each",
  },
  {
    id: "kienyeji_eggs",
    name: "Kienyeji Eggs",
    description: "Organic village eggs, rich in nutrients.",
    price: 100,
    category: "Protein",
    image: "https://images.pexels.com/photos/33489599/pexels-photo-33489599.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    unit: "each",
  },
];

export const categories = [...new Set(menuItems.map((item) => item.category))];
