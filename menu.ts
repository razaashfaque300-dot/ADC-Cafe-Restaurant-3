export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  veg: boolean;
  desc?: string;
  emoji: string;
  img: string;
  tag?: string;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
}

export const categories: Category[] = [
  { id: "biryani", label: "Biryani", icon: "🥘" },
  { id: "veg", label: "Veg Dishes", icon: "🍛" },
  { id: "chicken", label: "Chicken", icon: "🍗" },
  { id: "mutton", label: "Mutton", icon: "🥩" },
  { id: "friedrice", label: "Fried Rice", icon: "🍚" },
  { id: "noodles", label: "Noodles", icon: "🍜" },
  { id: "vegstarter", label: "Veg Starters", icon: "🍢" },
  { id: "nonvegstarter", label: "Non-Veg Starters", icon: "🍗" },
  { id: "breads", label: "Breads", icon: "🍞" },
  { id: "snacks", label: "Snacks", icon: "🍟" },
  { id: "sandwich", label: "Sandwiches", icon: "🥪" },
  { id: "eggs", label: "Eggs & Paneer", icon: "🥚" },
  { id: "drinks", label: "Drinks", icon: "☕" },
  { id: "soup", label: "Soup", icon: "🍲" },
  { id: "special", label: "ADC Special", icon: "⭐" },
];

// Real food photos (Pexels). Reusable per dish type.
const P = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400`;

const IMG = {
  chickenBiryani: P(9609860),
  muttonBiryani: P(9609840),
  vegBiryani: P(4439740),
  paneerCurry: P(11188417),
  paneerCurry2: P(35993886),
  chickenCurry: P(20408432),
  eggCurry: P(34217294),
  muttonCurry: P(28674690),
  friedRice: P(28503589),
  friedRice2: P(34683317),
  noodles: P(2764905),
  noodles2: P(30676160),
  paneerChilli: P(9609837),
  paneerTikka: P(8414681),
  friedChicken: P(37485644),
  friedChicken2: P(28674536),
  gobiManchurian: P(35071824),
  manchurian: P(35066808),
  paratha: P(20446390),
  pakora: P(35066805),
  streetSnack: P(30570738),
  sandwich: P(13995302),
  eggs: P(7696496),
  omelette: P(705127),
  tea: P(36662612),
  coffee: P(459489),
  coldCoffee: P(4869290),
  soup: P(25325508),
  soup2: P(16845652),
  choleBhature: P(20422124),
  thali: P(17050759),
};

let idc = 0;
const mk = (
  name: string,
  price: number,
  category: string,
  veg: boolean,
  emoji: string,
  img: string,
  extra?: { desc?: string; tag?: string }
): MenuItem => ({
  id: `item-${idc++}`,
  name,
  price,
  category,
  veg,
  emoji,
  img,
  desc: extra?.desc,
  tag: extra?.tag,
});

export const menu: MenuItem[] = [
  // Biryani
  mk("Chicken Biryani", 150, "biryani", false, "🍛", IMG.chickenBiryani, { tag: "Bestseller", desc: "Aromatic long-grain rice with tender chicken" }),
  mk("Mutton Biryani", 200, "biryani", false, "🍛", IMG.muttonBiryani, { desc: "Slow-cooked mutton dum biryani" }),
  mk("Paneer Biryani", 130, "biryani", true, "🍛", IMG.vegBiryani, { desc: "Rich paneer layered biryani" }),
  mk("Egg Biryani", 120, "biryani", false, "🍛", IMG.chickenBiryani, { desc: "Spiced rice with boiled eggs" }),
  mk("Veg Biryani", 110, "biryani", true, "🍛", IMG.vegBiryani, { desc: "Mixed vegetable dum biryani" }),

  // Veg Dishes
  mk("Veg Matar Paneer", 230, "veg", true, "🫛", IMG.paneerCurry2, { desc: "Peas & paneer in tomato gravy" }),
  mk("Paneer Butter Masala", 280, "veg", true, "🧈", IMG.paneerCurry, { tag: "Popular", desc: "Creamy buttery paneer curry" }),
  mk("Paneer Tikka Masala", 250, "veg", true, "🔥", IMG.paneerTikka, { desc: "Grilled paneer in spicy masala" }),
  mk("Shahi Paneer", 250, "veg", true, "👑", IMG.paneerCurry, { desc: "Royal creamy cashew gravy" }),
  mk("Mushroom Masala", 250, "veg", true, "🍄", IMG.paneerCurry2, { desc: "Mushrooms in rich masala" }),
  mk("Baby Corn Masala", 250, "veg", true, "🌽", IMG.paneerCurry2, { desc: "Baby corn in spicy gravy" }),
  mk("Paneer Mushroom Masala", 230, "veg", true, "🧀", IMG.paneerCurry, { desc: "Paneer & mushroom combo" }),
  mk("Paneer Mushroom Baby Corn Masala", 240, "veg", true, "🥘", IMG.paneerCurry2, { desc: "Loaded triple veg masala" }),

  // Chicken
  mk("Chicken Handi", 270, "chicken", false, "🍲", IMG.chickenCurry, { tag: "Chef's Pick", desc: "Traditional handi-style chicken" }),
  mk("Chicken Kadai", 250, "chicken", false, "🔥", IMG.chickenCurry, { desc: "Chicken with capsicum & spices" }),
  mk("Chicken Masala", 250, "chicken", false, "🍗", IMG.chickenCurry, { desc: "Classic chicken masala gravy" }),
  mk("Chicken Tawa Masala", 260, "chicken", false, "🍳", IMG.chickenCurry, { desc: "Tawa-fried spicy chicken" }),
  mk("Chicken Masala Fry", 280, "chicken", false, "🍖", IMG.friedChicken, { desc: "Dry masala fried chicken" }),
  mk("Chicken Patiala", 260, "chicken", false, "🥘", IMG.chickenCurry, { desc: "Punjabi-style rich chicken" }),
  mk("Chicken Kolhapuri", 250, "chicken", false, "🌶️", IMG.chickenCurry, { desc: "Fiery Kolhapuri masala" }),

  // Mutton
  mk("Mutton Handi", 320, "mutton", false, "🍲", IMG.muttonCurry, { desc: "Handi-style tender mutton" }),
  mk("Mutton Masala", 330, "mutton", false, "🥩", IMG.muttonCurry, { desc: "Rich mutton masala gravy" }),
  mk("Mutton Kadai", 300, "mutton", false, "🔥", IMG.muttonCurry, { desc: "Mutton with peppers & spice" }),
  mk("Mutton Tawa Masala", 320, "mutton", false, "🍳", IMG.muttonCurry, { desc: "Tawa mutton special" }),
  mk("Mutton Masala Fry", 330, "mutton", false, "🍖", IMG.muttonCurry, { desc: "Dry fried mutton masala" }),
  mk("Mutton Kolhapuri", 330, "mutton", false, "🌶️", IMG.muttonCurry, { desc: "Spicy Kolhapuri mutton" }),

  // Fried Rice
  mk("Veg Fried Rice", 90, "friedrice", true, "🍚", IMG.friedRice),
  mk("Veg Schezwan Rice", 100, "friedrice", true, "🍚", IMG.friedRice),
  mk("Veg Tripar Rice", 150, "friedrice", true, "🍚", IMG.friedRice),
  mk("Paneer Fried Rice", 120, "friedrice", true, "🍚", IMG.friedRice2),
  mk("Paneer Schezwan Rice", 130, "friedrice", true, "🍚", IMG.friedRice2),
  mk("Chicken Fried Rice", 130, "friedrice", false, "🍚", IMG.friedRice2, { tag: "Popular" }),
  mk("Chicken Schezwan Rice", 140, "friedrice", false, "🍚", IMG.friedRice2),
  mk("Chicken Tripar Rice", 180, "friedrice", false, "🍚", IMG.friedRice2),
  mk("Egg Fried Rice", 100, "friedrice", false, "🍚", IMG.friedRice),
  mk("Egg Schezwan Rice", 110, "friedrice", false, "🍚", IMG.friedRice),
  mk("Egg Tripar Rice", 160, "friedrice", false, "🍚", IMG.friedRice),
  mk("Chicken Competition Rice", 120, "friedrice", false, "🍚", IMG.friedRice2),

  // Noodles
  mk("Veg Noodles", 80, "noodles", true, "🍜", IMG.noodles),
  mk("Veg Schezwan Noodles", 90, "noodles", true, "🍜", IMG.noodles),
  mk("Veg Tripar Noodles", 120, "noodles", true, "🍜", IMG.noodles),
  mk("Egg Noodles", 100, "noodles", false, "🍜", IMG.noodles2),
  mk("Chicken Noodles", 120, "noodles", false, "🍜", IMG.noodles2, { tag: "Popular" }),
  mk("Chicken Schezwan Noodles", 130, "noodles", false, "🍜", IMG.noodles2),
  mk("Chicken Tripar Noodles", 170, "noodles", false, "🍜", IMG.noodles2),
  mk("Paneer Noodles", 120, "noodles", true, "🍜", IMG.noodles),
  mk("Paneer Schezwan Noodles", 130, "noodles", true, "🍜", IMG.noodles),
  mk("Mix Noodles", 130, "noodles", false, "🍜", IMG.noodles2),

  // Veg Starters
  mk("Paneer Chilli", 230, "vegstarter", true, "🌶️", IMG.paneerChilli, { tag: "Bestseller" }),
  mk("Paneer 65", 220, "vegstarter", true, "🧀", IMG.paneerChilli),
  mk("Paneer Crispy", 250, "vegstarter", true, "🍤", IMG.paneerTikka),
  mk("Paneer Manchurian", 220, "vegstarter", true, "🍢", IMG.manchurian),
  mk("Veg Manchurian", 120, "vegstarter", true, "🥦", IMG.manchurian),
  mk("Veg Lollipop", 150, "vegstarter", true, "🍭", IMG.gobiManchurian),
  mk("Veg Crispy", 180, "vegstarter", true, "🍤", IMG.gobiManchurian),
  mk("Baby Corn Chilli", 230, "vegstarter", true, "🌽", IMG.gobiManchurian),
  mk("Mushroom Chilli", 240, "vegstarter", true, "🍄", IMG.gobiManchurian),
  mk("Paneer Mushroom Chilli", 250, "vegstarter", true, "🧀", IMG.paneerChilli),
  mk("Mushroom Manchurian", 200, "vegstarter", true, "🍄", IMG.manchurian),

  // Non-Veg Starters
  mk("Chicken Chilli", 250, "nonvegstarter", false, "🌶️", IMG.paneerChilli, { tag: "Bestseller" }),
  mk("Chicken Manchurian", 230, "nonvegstarter", false, "🍢", IMG.manchurian),
  mk("Chicken 65", 230, "nonvegstarter", false, "🍗", IMG.friedChicken),
  mk("Chicken Crispy", 260, "nonvegstarter", false, "🍤", IMG.friedChicken2),
  mk("Chicken Lollipop", 250, "nonvegstarter", false, "🍭", IMG.friedChicken, { tag: "Popular" }),
  mk("Mutton Chilli", 350, "nonvegstarter", false, "🥩", IMG.muttonCurry),

  // Breads
  mk("Tawa Roti", 15, "breads", true, "🫓", IMG.paratha),
  mk("Butter Tawa Roti", 20, "breads", true, "🧈", IMG.paratha),
  mk("Lachha Paratha", 40, "breads", true, "🥯", IMG.paratha),
  mk("Fry Papad", 15, "breads", true, "🍘", IMG.paratha),

  // Snacks
  mk("Chicken Pakora (4 pcs)", 120, "snacks", false, "🍗", IMG.pakora),
  mk("Cheese Pakora (8 pcs)", 150, "snacks", true, "🧀", IMG.pakora),
  mk("Egg Pakora (8 pcs)", 50, "snacks", false, "🥚", IMG.pakora),
  mk("Kanda Bhajji", 100, "snacks", true, "🧅", IMG.streetSnack),

  // Sandwiches
  mk("Veg Sandwich", 30, "sandwich", true, "🥪", IMG.sandwich),
  mk("Veg Cheese Sandwich", 40, "sandwich", true, "🧀", IMG.sandwich),
  mk("Cheese Sandwich", 50, "sandwich", true, "🧀", IMG.sandwich),
  mk("Omelette Sandwich", 50, "sandwich", false, "🍳", IMG.sandwich),

  // Eggs & Paneer
  mk("Egg Bhurji", 60, "eggs", false, "🍳", IMG.eggs),
  mk("Paneer Bhurji", 120, "eggs", true, "🧀", IMG.eggs),
  mk("Omelette", 50, "eggs", false, "🍳", IMG.omelette),
  mk("Boiled Egg", 30, "eggs", false, "🥚", IMG.eggs),
  mk("Boiled Egg Fry", 40, "eggs", false, "🍳", IMG.eggs),

  // Drinks
  mk("Tea", 15, "drinks", true, "🍵", IMG.tea),
  mk("Coffee", 25, "drinks", true, "☕", IMG.coffee),
  mk("Cold Coffee", 60, "drinks", true, "🥤", IMG.coldCoffee, { tag: "Popular" }),

  // Soup
  mk("Veg Manchow Soup", 100, "soup", true, "🍲", IMG.soup),
  mk("Chicken Manchow Soup", 125, "soup", false, "🍲", IMG.soup2),
  mk("Sweet Corn Soup", 130, "soup", true, "🌽", IMG.soup),

  // ADC Special
  mk("Chole Bhature", 60, "special", true, "🍛", IMG.choleBhature, { tag: "Breakfast · 9:30-12:30", desc: "Fluffy bhature with spicy chole" }),
  mk("Puri Chole", 50, "special", true, "🫓", IMG.choleBhature, { tag: "Breakfast · 9:30-12:30", desc: "Crispy puri with chole" }),
  mk("Chicken & Rice", 100, "special", false, "🍗", IMG.chickenBiryani, { tag: "Lunch · 12:30-3:30", desc: "Homely chicken with steamed rice" }),
  mk("Mutton Rice", 180, "special", false, "🥩", IMG.muttonBiryani, { tag: "Lunch · 12:30-3:30", desc: "Mutton curry with rice" }),
];

export const WHATSAPP_NUMBER = "918873283964";
export const DELIVERY_FEE = 0;
