export const PHONE_DISPLAY = "0315-384-6388";
export const PHONE_TEL = "+923153846388";
export const PHONE_SECONDARY = "0321 111 7293";
export const WHATSAPP_NUMBER = "923153846388";
export const WHATSAPP_ORDER =
  "https://wa.me/923153846388?text=Hi%20Sajjeez%2C%20I%27d%20like%20to%20order%20sajji%21";
export const WHATSAPP_PLACE =
  "https://wa.me/923153846388?text=Hi%20Sajjeez%2C%20I%27d%20like%20to%20place%20an%20order";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Allama+Iqbal+Road+near+Garhi+Shahu+Police+Station+Lahore";
export const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Allama+Iqbal+Road+near+Garhi+Shahu+Police+Station+Lahore&t=&z=16&ie=UTF8&iwloc=&output=embed";
export const HOURS = "Daily 1:00 PM – 2:00 AM";
export const HOURS_SHORT = "1PM–2AM";
export const ADDRESS_LINES = [
  "Allama Iqbal Road,",
  "Near Garhi Shahu Police Station,",
  "Garhi Shahu, Lahore",
];
export const ADDRESS_ONE_LINE =
  "Allama Iqbal Road, Near Garhi Shahu Police Station, Garhi Shahu, Lahore";

export const FACEBOOK_URL = "https://www.facebook.com/sajjeez";
export const INSTAGRAM_URL = "https://www.instagram.com/sajjeez";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.smsami.sajjeez";

export const DEALS_CLASSIC_NOTE =
  "All deals serve Sajjeez Classic chicken (without flavor). Quarters are served with a leg piece.";

export type SajjiFlavor =
  | "Classic"
  | "Peri-Peri"
  | "Chipotle"
  | "Smokey BBQ"
  | "Lemon & Herb"
  | "Honey Mustard";

export const FLAVORS: SajjiFlavor[] = [
  "Classic",
  "Peri-Peri",
  "Chipotle",
  "Smokey BBQ",
  "Lemon & Herb",
  "Honey Mustard",
];

export const FLAVORED_OPTIONS = FLAVORS.filter((f) => f !== "Classic");

/** Chip colours echo the printed menu's flavor list */
export const FLAVOR_COLORS: Record<SajjiFlavor, string> = {
  Classic: "#C79A5D",
  "Peri-Peri": "#ED1B1F",
  Chipotle: "#B3261E",
  "Smokey BBQ": "#7A2314",
  "Lemon & Herb": "#5E9E1F",
  "Honey Mustard": "#D99A00",
};

export type MenuCategory =
  | "deals"
  | "sajji"
  | "fries"
  | "sides"
  | "drinks"
  | "sparkling";

export type SajjiStyle = "rice" | "chick-fries";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategory;
  badge?: string;
  serves?: string;
  customizable?: boolean;
  classicPrice?: number;
  flavoredPrice?: number;
  style?: SajjiStyle;
  familyDealPicker?: boolean;
  /** What comes in a deal, shown as a bullet list */
  includes?: string[];
}

export const DEALS: MenuItem[] = [
  {
    id: "family-deal",
    name: "Family Deal",
    includes: ["Any Two Full Sajji (Chick & Fries / Rice Sajji)", "2 Drinks (1.5L)"],
    description:
      "Any Two Full Sajji (Choice of Chick & Fries or Rice Sajji) + 2 Drinks (1.5 L each)",
    price: 6300,
    image:
      "/assets/premium_restaurant_advertising_photograph_of_a_large_family_chicken_sajji_meal.png",
    category: "deals",
    badge: "WOW",
    serves: "Serves 8–10",
    familyDealPicker: true,
  },
  {
    id: "deal-01",
    name: "Deal 01",
    includes: ["Qtr Rice Sajji", "Shaw Shake Fries", "500ml Drink"],
    description: "Qtr Rice Sajji + Shaw Shake Fries + 500ml Drink",
    price: 1350,
    image:
      "/assets/premium_restaurant_deal_photograph_showing_one_complete_fries_chicken_sajji.png",
    category: "deals",
    serves: "Serves 2",
  },
  {
    id: "deal-02",
    name: "Deal 02",
    includes: ["Qtr Chick & Fries", "Qtr Rice Sajji", "500ml Drink"],
    description: "Qtr Chick & Fries + Qtr Rice Sajji + 500ml Drink",
    price: 1750,
    image:
      "/assets/premium_restaurant_deal_photograph_showing_one_half_fries_chicken_sajji_platter.png",
    category: "deals",
    serves: "Serves 2–3",
  },
  {
    id: "deal-03",
    name: "Deal 03",
    includes: ["Half Chick & Fries", "Shaw Shake Fries", "2 Drinks 500ml"],
    description: "Half Chick & Fries + Shaw Shake Fries + 2 Drinks (500ml)",
    price: 2290,
    image:
      "/assets/compact_restaurant_deal_photograph_showing_one_half_fries_chicken_sajji_platter.png",
    category: "deals",
    serves: "Serves 3",
  },
  {
    id: "deal-04",
    name: "Deal 04",
    includes: ["Half Rice Sajji", "Half Chick & Fries", "Loaded Fries", "1.5L Drink"],
    description:
      "Half Rice Sajji + Half Chick & Fries + Loaded Fries + 1.5L Drink",
    price: 3750,
    image:
      "/assets/compact_restaurant_deal_photograph_showing_one_quarter_fries_chicken_sajji.png",
    category: "deals",
    badge: "SAVER",
    serves: "Serves 4–5",
  },
  {
    id: "deal-05",
    name: "Deal 05",
    includes: ["Full Chick & Fries", "Half Rice Sajji", "1.5L Drink"],
    description: "Full Chick & Fries + Half Rice Sajji + 1.5L Drink",
    price: 4750,
    image:
      "/assets/compact_restaurant_deal_photograph_showing_one_quarter_rice_chicken_sajji_meal.png",
    category: "deals",
    serves: "Serves 6–7",
  },
];

export const FAMILY_DEAL_FEATURES = [
  "Any Two Full Sajji (Rice or Chick & Fries)",
  "2 Cold Drinks (1.5L each)",
  "Classic chicken only",
  "Perfect for 8–10 Family & Friends",
];

export const RICE_SAJJI: MenuItem[] = [
  {
    id: "full-rice",
    name: "Full Rice Chicken Sajji",
    includes: ["Full sajji with rice", "3 Raita", "Special 3 tomato chutnies dips"],
    description:
      "Full sajji with rice, 3 Raita, Special 3 tomato chutnies dips.",
    price: 2900,
    classicPrice: 2900,
    flavoredPrice: 3300,
    image:
      "/assets/high_end_restaurant_menu_photography_of_one_complete_lahore_style_whole.png",
    category: "sajji",
    style: "rice",
    badge: "BESTSELLER",
    serves: "Serves 3–4",
    customizable: true,
  },
  {
    id: "half-rice",
    name: "Half Rice Chicken Sajji",
    includes: ["Half sajji with rice", "2 Raita", "Special 1 tomato chutney dip"],
    description:
      "Half sajji with rice, 2 Raita, Special 1 tomato chutney dip.",
    price: 1500,
    classicPrice: 1500,
    flavoredPrice: 1700,
    image:
      "/assets/commercial_restaurant_menu_photograph_of_half_a_lahore_style_roasted_chicken_1.png",
    category: "sajji",
    style: "rice",
    serves: "Serves 2",
    customizable: true,
  },
  {
    id: "quarter-rice-leg",
    name: "Quarter Rice Chicken Sajji (Leg)",
    includes: ["Quarter leg piece sajji with rice", "1 Raita", "1 Tomato chutney dip"],
    description: "Quarter leg piece sajji with rice, 1 raita and 1 tomato chutney dip.",
    price: 800,
    classicPrice: 800,
    flavoredPrice: 900,
    image:
      "/assets/premium_menu_photography_of_one_quarter_portion_of_authentic_lahore_chicken_2.png",
    category: "sajji",
    style: "rice",
    badge: "QUICK BITE",
    serves: "Serves 1",
    customizable: true,
  },
  {
    id: "quarter-rice-chest",
    name: "Quarter Rice Chicken Sajji (Chest)",
    includes: ["Quarter chest piece sajji with rice", "1 Raita", "1 Tomato chutney dip"],
    description:
      "Quarter chest piece sajji with rice, 1 raita and 1 tomato chutney dip.",
    price: 850,
    classicPrice: 850,
    flavoredPrice: 950,
    image:
      "/assets/premium_menu_photography_of_one_quarter_portion_of_authentic_lahore_chicken_2.png",
    category: "sajji",
    style: "rice",
    serves: "Serves 1",
    customizable: true,
  },
];

export const CHICK_FRIES_SAJJI: MenuItem[] = [
  {
    id: "full-chick-fries",
    name: "Full Chick & Fries",
    includes: [
      "Full Sajjeez rotisserie chicken",
      "Lots of fries",
      "4 garlic dips",
      "2 hot sauce dips",
      "2 special tomato chutnies dips",
      "6 special large thin breads (tortilla)",
    ],
    description:
      "Full Sajjeez rotisserie chicken, Lots of fries, 4 garlic dips, 2 hot sauce dips, 2 special tomato chutnies dips, 6 special large thin breads (tortilla).",
    price: 3190,
    classicPrice: 3190,
    flavoredPrice: 3520,
    image:
      "/assets/editorial_restaurant_photograph_of_a_full_lahore_style_chicken_sajji_platter_on.png",
    category: "sajji",
    style: "chick-fries",
    badge: "CHEF SPECIAL",
    serves: "Serves 3–4",
    customizable: true,
  },
  {
    id: "half-chick-fries",
    name: "Half Chick & Fries",
    includes: [
      "2 garlic dips",
      "Fries",
      "1 hot sauce dip",
      "1 special tomato chutney dip",
      "3 special large thin breads",
    ],
    description:
      "2 garlic dips, Fries, 1 hot sauce dip, 1 special tomato chutney dip, 3 special large thin breads.",
    price: 1690,
    classicPrice: 1690,
    flavoredPrice: 1850,
    image:
      "/assets/commercial_restaurant_menu_photograph_of_half_a_lahore_style_roasted_chicken_2.png",
    category: "sajji",
    style: "chick-fries",
    serves: "Serves 2",
    customizable: true,
  },
  {
    id: "quarter-chick-fries-leg",
    name: "Quarter Chick & Fries (Leg)",
    includes: ["Quarter leg piece with fries", "1 Raita", "1 Tomato chutney dip"],
    description:
      "Quarter leg piece with fries, 1 raita and 1 tomato chutney dip.",
    price: 900,
    classicPrice: 900,
    flavoredPrice: 990,
    image:
      "/assets/premium_menu_photography_of_one_quarter_portion_of_authentic_lahore_chicken_1.png",
    category: "sajji",
    style: "chick-fries",
    serves: "Serves 1",
    customizable: true,
  },
  {
    id: "quarter-chick-fries-chest",
    name: "Quarter Chick & Fries (Chest)",
    includes: ["Quarter chest piece with fries", "1 Raita", "1 Tomato chutney dip"],
    description:
      "Quarter chest piece with fries, 1 raita and 1 tomato chutney dip.",
    price: 950,
    classicPrice: 950,
    flavoredPrice: 1040,
    image:
      "/assets/premium_menu_photography_of_one_quarter_portion_of_authentic_lahore_chicken_1.png",
    category: "sajji",
    style: "chick-fries",
    serves: "Serves 1",
    customizable: true,
  },
];

export const SAJJI: MenuItem[] = [...RICE_SAJJI, ...CHICK_FRIES_SAJJI];

const PORTION_LABELS = ["Full", "Half", "Quarter (Leg)", "Quarter (Chest)"];

/** Single source of truth — derived from sajji arrays so table and cards never drift */
export function buildSajjiPriceRows() {
  return RICE_SAJJI.map((rice, i) => {
    const cf = CHICK_FRIES_SAJJI[i];
    return {
      label: PORTION_LABELS[i],
      riceClassic: rice.classicPrice ?? rice.price,
      riceFlavored: rice.flavoredPrice ?? rice.price,
      chickFriesClassic: cf.classicPrice ?? cf.price,
      chickFriesFlavored: cf.flavoredPrice ?? cf.price,
    };
  });
}

export const SAJJI_PRICE_ROWS = buildSajjiPriceRows();

/** @deprecated use SAJJI_PRICE_ROWS — kept for any imports */
export const FLAVOR_PRICE_TABLE = SAJJI_PRICE_ROWS.map((row) => ({
  label: row.label,
  rice: row.riceFlavored,
  chickFries: row.chickFriesFlavored,
}));

export const FRIES: MenuItem[] = [
  {
    id: "regular-fries",
    name: "Regular Fries",
    description: "Hot, crispy golden french fries lightly salted.",
    price: 200,
    image:
      "/assets/close_up_commercial_menu_photograph_of_a_regular_restaurant_serving_of_crisp.png",
    category: "fries",
  },
  {
    id: "large-fries",
    name: "Large Fries",
    description: "Extra large portion of hot crispy golden fries.",
    price: 380,
    image:
      "/assets/commercial_menu_photograph_of_a_generous_large_portion_of_crisp_golden_straight.png",
    category: "fries",
  },
  {
    id: "loaded-fries",
    name: "Loaded Fries",
    description: "Crispy fries loaded with creamy sauce and toppings.",
    price: 490,
    image:
      "/assets/commercial_restaurant_menu_photograph_of_golden_fries_loaded_with_creamy_sauce.png",
    category: "fries",
    badge: "LOADED",
  },
  {
    id: "shaw-shake-fries",
    name: "Shaw Shake Fries",
    description:
      "Golden fries loaded with signature shaw shake sauce and toppings.",
    price: 590,
    image:
      "/assets/commercial_restaurant_menu_photograph_of_golden_fries_loaded_with_creamy_sauce.png",
    category: "fries",
    badge: "POPULAR",
  },
];

export const SIDES: MenuItem[] = [
  {
    id: "raita",
    name: "Raita",
    description: "Cool yogurt sauce with fresh herbs.",
    price: 50,
    image:
      "/assets/small_round_ceramic_bowl_filled_with_creamy_white_pakistani_raita_with_tiny.png",
    category: "sides",
  },
  {
    id: "tomato-chutney",
    name: "Tomato Chutney",
    description: "Special house tomato chutney dip.",
    price: 90,
    image:
      "/assets/small_round_ceramic_bowl_containing_glossy_deep_red_spicy_hot_sauce_centered_on.png",
    category: "sides",
  },
  {
    id: "saj-bread",
    name: "Saj Bread",
    description: "Special large thin bread (tortilla).",
    price: 50,
    image:
      "/assets/small_stack_of_freshly_cooked_thin_pakistani_flatbread_with_light_golden.png",
    category: "sides",
  },
  {
    id: "garlic-dip",
    name: "Garlic Dip",
    description: "Rich, creamy homemade garlic dip.",
    price: 100,
    image:
      "/assets/small_round_ceramic_bowl_filled_with_thick_creamy_white_garlic_sauce_centered.png",
    category: "sides",
    badge: "MUST HAVE",
  },
  {
    id: "salad",
    name: "Salad",
    description: "Fresh salad with cucumber, onion and tomatoes.",
    price: 250,
    image:
      "/assets/small_round_bowl_containing_sliced_red_onion_cucumber_and_fresh_simple_salad.png",
    category: "sides",
  },
  {
    id: "hot-sauce-dip",
    name: "Hot Sauce Dip",
    description: "Spicy hot sauce dip.",
    price: 50,
    image:
      "/assets/small_round_ceramic_bowl_containing_glossy_deep_red_spicy_hot_sauce_centered_on.png",
    category: "sides",
  },
];

export const SPARKLING_DRINKS: MenuItem[] = [
  {
    id: "sparkling-blue",
    name: "Electric Blue Pop (Blueberry)",
    description: "Refreshing sparkling drink with blueberry flavor.",
    price: 250,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "sparkling",
  },
  {
    id: "sparkling-peach",
    name: "Golden Glow (Peach)",
    description: "Refreshing sparkling drink with peach flavor.",
    price: 250,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "sparkling",
  },
  {
    id: "sparkling-lychee",
    name: "Pearl Dew (Lychee)",
    description: "Refreshing sparkling drink with lychee flavor.",
    price: 250,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "sparkling",
  },
  {
    id: "sparkling-strawberry",
    name: "Lover's Punch (Strawberry)",
    description: "Refreshing sparkling drink with strawberry flavor.",
    price: 250,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "sparkling",
  },
];

export const DRINKS: MenuItem[] = [
  {
    id: "drink-345",
    name: "Cold Drink (345ml)",
    description: "345ml chilled bottle of soft drink.",
    price: 90,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
  {
    id: "drink-500",
    name: "Cold Drink (500ml)",
    description: "500ml single-serve chilled cold drink.",
    price: 140,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
  {
    id: "drink-500-diet",
    name: "Cold Drink Diet (500ml)",
    description: "500ml chilled diet soft drink.",
    price: 180,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
  {
    id: "drink-1_5",
    name: "Cold Drink (1.5L)",
    description: "Large 1.5L chilled bottle of soft drink.",
    price: 240,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
  {
    id: "drink-2l",
    name: "Cold Drink (2L)",
    description: "Family-size 2L chilled bottle of soft drink.",
    price: 290,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
  {
    id: "water-500",
    name: "Mineral Water (500ml)",
    description: "500ml pure mineral water bottle.",
    price: 90,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
  {
    id: "water-1_5",
    name: "Mineral Water (1.5L)",
    description: "Pure chilled mineral water 1.5L.",
    price: 150,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
  {
    id: "disposable-glass",
    name: "Disposable Glass",
    description: "Disposable glass for drinks.",
    price: 10,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
];

export const SAJJI_ADDONS = [
  { id: "extra-raita", label: "Extra Raita", price: 50 },
  { id: "saj-bread", label: "Extra Saj Bread", price: 50 },
  { id: "tomato-chutney", label: "Extra Tomato Chutney", price: 90 },
  { id: "garlic-dip", label: "Extra Garlic Dip", price: 100 },
  { id: "salad", label: "Extra Salad", price: 250 },
  { id: "hot-sauce", label: "Extra Hot Sauce Dip", price: 50 },
];

export const ALL_ITEMS: MenuItem[] = [
  ...DEALS,
  ...SAJJI,
  ...FRIES,
  ...SIDES,
  ...SPARKLING_DRINKS,
  ...DRINKS,
];

export const GALLERY = [
  {
    src: "/assets/editorial_restaurant_photograph_of_a_full_lahore_style_chicken_sajji_platter_on.png",
    alt: "Whole Chicken Sajji Platter over Fries & Rice",
  },
  {
    src: "/assets/high_end_restaurant_menu_photography_of_one_complete_lahore_style_whole.png",
    alt: "Arabic Spit Roasted Rotisserie Sajji",
  },
  {
    src: "/assets/commercial_menu_photograph_of_a_generous_large_portion_of_crisp_golden_straight.png",
    alt: "Crispy Golden French Fries with Dip",
  },
  {
    src: "/assets/small_stack_of_freshly_cooked_thin_pakistani_flatbread_with_light_golden.png",
    alt: "Fresh Saj Bread",
  },
  {
    src: "/assets/close_up_editorial_food_photograph_of_three_small_serving_bowls_containing.png",
    alt: "Fresh Raita, Chutney & Salad Bowls",
  },
  {
    src: "/assets/premium_restaurant_deal_photograph_showing_one_complete_fries_chicken_sajji.png",
    alt: "Sajji Deal Combo with Ice Cold Beverage",
  },
];

export const HERO_IMAGE =
  "/assets/premium_commercial_food_photography_of_authentic_lahore_style_whole_chicken.png";

export function formatPrice(n: number) {
  return `Rs. ${n.toLocaleString("en-PK")}`;
}

export function getSajjiPrice(
  item: { price: number; classicPrice?: number; flavoredPrice?: number },
  flavor: SajjiFlavor
): number {
  if (flavor === "Classic") {
    return item.classicPrice ?? item.price;
  }
  return item.flavoredPrice ?? item.price;
}

export function whatsappItemLink(name: string, price: number) {
  const text = encodeURIComponent(
    `I'd like to order the ${name} (Rs. ${price.toLocaleString("en-PK")})`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
