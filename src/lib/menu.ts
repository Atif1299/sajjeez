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

export type SpiceLevel = "Mild" | "Medium" | "Spicy" | "Extra Spicy";
export type MenuCategory = "deals" | "sajji" | "fries" | "sides" | "drinks";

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
}

export const DEALS: MenuItem[] = [
  {
    id: "family-feast",
    name: "Family Feast Deal",
    description: "Perfect for 8 – 10 Family & Friends",
    price: 4900,
    image:
      "/assets/premium_restaurant_advertising_photograph_of_a_large_family_chicken_sajji_meal.png",
    category: "deals",
    badge: "BEST VALUE",
    serves: "Serves 8–10",
    customizable: true,
  },
  {
    id: "deal-01",
    name: "Solo Sajji Deal (Deal 01)",
    description: "1 Full Sajji (Fries/Rice) + 1 Regular Fries + 1 Cold Drink (1.5L)",
    price: 2250,
    image:
      "/assets/premium_restaurant_deal_photograph_showing_one_complete_fries_chicken_sajji.png",
    category: "deals",
    badge: "POPULAR DEAL",
    serves: "Serves 2–3",
    customizable: true,
  },
  {
    id: "deal-02",
    name: "Duo Crave Deal (Deal 02)",
    description: "1 Full Sajji (Fries/Rice) + 1 Large Fries + 1 Cold Drink (1.5L)",
    price: 2350,
    image:
      "/assets/premium_restaurant_deal_photograph_showing_one_half_fries_chicken_sajji_platter.png",
    category: "deals",
    serves: "Serves 3",
    customizable: true,
  },
  {
    id: "deal-03",
    name: "Trio Feast Deal (Deal 03)",
    description: "1 Full Sajji (Fries/Rice) + 1 Regular Fries + 1 Cold Drink (1.5L)",
    price: 1950,
    image:
      "/assets/compact_restaurant_deal_photograph_showing_one_half_fries_chicken_sajji_platter.png",
    category: "deals",
    serves: "Serves 3",
    customizable: true,
  },
  {
    id: "deal-04",
    name: "Group Sajji Deal (Deal 04)",
    description: "1 Full Sajji (Fries/Rice) + 2 Regular Fries + 2 Cold Drinks (1.5L)",
    price: 3250,
    image:
      "/assets/compact_restaurant_deal_photograph_showing_one_quarter_fries_chicken_sajji.png",
    category: "deals",
    badge: "SAVER",
    serves: "Serves 4–5",
    customizable: true,
  },
  {
    id: "deal-05",
    name: "Mega Sajji Deal (Deal 05)",
    description: "1 Full Sajji (Fries/Rice) + 2 Large Fries + 2 Cold Drinks (1.5L)",
    price: 3750,
    image:
      "/assets/compact_restaurant_deal_photograph_showing_one_quarter_rice_chicken_sajji_meal.png",
    category: "deals",
    serves: "Serves 6–7",
    customizable: true,
  },
];

export const FAMILY_FEAST_FEATURES = [
  "2 Full Rotisserie Sajji (Fries/Rice)",
  "2 Large Crispy Golden Fries",
  "2 Cold Drinks (1.5L each)",
  "Complimentary Fresh Raitas & Dips",
];

export const SAJJI: MenuItem[] = [
  {
    id: "full-rice",
    name: "Full Rice Chicken Sajji",
    description:
      "Full slow-roasted rotisserie chicken sajji served over aromatic spiced basmati rice with fresh salad, 2 cool raitas, and 3 house tomato chutneys.",
    price: 2400,
    image:
      "/assets/high_end_restaurant_menu_photography_of_one_complete_lahore_style_whole.png",
    category: "sajji",
    badge: "BESTSELLER",
    serves: "Serves 3–4",
    customizable: true,
  },
  {
    id: "full-fries",
    name: "Full Fries Chicken Sajji",
    description:
      "Full rotisserie chicken sajji served on a massive bed of hot crispy golden french fries with garlic mayo dips, salad & 2 fresh naans.",
    price: 2750,
    image:
      "/assets/editorial_restaurant_photograph_of_a_full_lahore_style_chicken_sajji_platter_on.png",
    category: "sajji",
    badge: "CHEF SPECIAL",
    serves: "Serves 3–4",
    customizable: true,
  },
  {
    id: "half-rice",
    name: "Half Rice Chicken Sajji",
    description:
      "Half rotisserie chicken sajji with seasoned basmati rice, cucumber salad, raita and spicy tomato chutney.",
    price: 1250,
    image:
      "/assets/commercial_restaurant_menu_photograph_of_half_a_lahore_style_roasted_chicken_1.png",
    category: "sajji",
    serves: "Serves 2",
    customizable: true,
  },
  {
    id: "half-fries",
    name: "Half Fries Chicken Sajji",
    description:
      "Half rotisserie chicken sajji paired with crispy golden fries, garlic dip, salad, and warm naan.",
    price: 1450,
    image:
      "/assets/commercial_restaurant_menu_photograph_of_half_a_lahore_style_roasted_chicken_2.png",
    category: "sajji",
    serves: "Serves 2",
    customizable: true,
  },
  {
    id: "quarter-rice",
    name: "Quarter Rice Chicken Sajji",
    description:
      "Quarter rotisserie chicken leg piece served over spiced basmati rice, fresh salad and mint raita.",
    price: 700,
    image:
      "/assets/premium_menu_photography_of_one_quarter_portion_of_authentic_lahore_chicken_1.png",
    category: "sajji",
    badge: "QUICK BITE",
    serves: "Serves 1",
    customizable: true,
  },
  {
    id: "quarter-fries",
    name: "Quarter Fries Chicken Sajji",
    description:
      "Quarter rotisserie chicken leg piece served with hot crispy french fries, garlic mayo and warm naan.",
    price: 800,
    image:
      "/assets/premium_menu_photography_of_one_quarter_portion_of_authentic_lahore_chicken_2.png",
    category: "sajji",
    serves: "Serves 1",
    customizable: true,
  },
];

export const FRIES: MenuItem[] = [
  {
    id: "regular-fries",
    name: "Regular Golden Fries",
    description: "Hot, crispy golden french fries lightly salted.",
    price: 150,
    image:
      "/assets/close_up_commercial_menu_photograph_of_a_regular_restaurant_serving_of_crisp.png",
    category: "fries",
  },
  {
    id: "large-fries",
    name: "Large Golden Fries",
    description: "Extra large portion of hot crispy golden fries.",
    price: 250,
    image:
      "/assets/commercial_menu_photograph_of_a_generous_large_portion_of_crisp_golden_straight.png",
    category: "fries",
  },
  {
    id: "masala-fries",
    name: "Spicy Masala Fries",
    description:
      "Golden fries generously tossed in secret Arabic chat masala spice mix.",
    price: 290,
    image:
      "/assets/commercial_restaurant_menu_photograph_of_crisp_golden_fries_coated_evenly_in_a.png",
    category: "fries",
    badge: "HOT & SPICY",
  },
  {
    id: "cheese-fries",
    name: "Melted Cheese Fries",
    description:
      "Crispy fries smothered in rich, warm creamy cheddar cheese sauce.",
    price: 390,
    image:
      "/assets/close_up_editorial_restaurant_photograph_of_crisp_golden_seasoned_fries_piled.png",
    category: "fries",
    badge: "CHEESY",
  },
  {
    id: "shaw-shake",
    name: "Shaw Shake Loaded Fries",
    description:
      "Ultimate bowl loaded with fries, tender chicken chunks, melted cheese, jalapeños & signature chili mayo.",
    price: 490,
    image:
      "/assets/commercial_restaurant_menu_photograph_of_golden_fries_loaded_with_creamy_sauce.png",
    category: "fries",
    badge: "LOADED",
  },
];

export const SIDES: MenuItem[] = [
  {
    id: "mint-raita",
    name: "Fresh Mint Raita",
    description:
      "Cool yogurt sauce infused with cucumber, fresh herbs & roasted cumin.",
    price: 50,
    image:
      "/assets/small_round_ceramic_bowl_filled_with_creamy_white_pakistani_raita_with_tiny.png",
    category: "sides",
  },
  {
    id: "garlic-mayo",
    name: "Garlic Mayo Dip",
    description: "Rich, creamy homemade garlic mayonnaise dip.",
    price: 100,
    image:
      "/assets/small_round_ceramic_bowl_filled_with_thick_creamy_white_garlic_sauce_centered.png",
    category: "sides",
    badge: "MUST HAVE",
  },
  {
    id: "mint-chutney",
    name: "Green Mint Chutney",
    description: "Tangy mint and coriander green chutney.",
    price: 80,
    image:
      "/assets/close_up_editorial_food_photograph_of_three_small_serving_bowls_containing.png",
    category: "sides",
  },
  {
    id: "chili-garlic",
    name: "Chili Garlic Sauce",
    description: "Spicy dark red tomato chili garlic chutney dip.",
    price: 100,
    image:
      "/assets/small_round_ceramic_bowl_containing_glossy_deep_red_spicy_hot_sauce_centered_on.png",
    category: "sides",
  },
  {
    id: "naan",
    name: "Fresh Tandoori Naan",
    description: "Warm tandoori naan flatbread brushed with butter ghee.",
    price: 60,
    image:
      "/assets/small_stack_of_freshly_cooked_thin_pakistani_flatbread_with_light_golden.png",
    category: "sides",
  },
  {
    id: "salad",
    name: "Fresh Salad Bowl",
    description: "Crisp cucumber, red onion rings, tomatoes and fresh lemon.",
    price: 120,
    image:
      "/assets/small_round_bowl_containing_sliced_red_onion_cucumber_and_fresh_simple_salad.png",
    category: "sides",
  },
];

export const DRINKS: MenuItem[] = [
  {
    id: "drink-1_5",
    name: "1.5L Pepsi / 7Up / Mirinda",
    description: "Large 1.5L chilled bottle of your favorite soft drink.",
    price: 220,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
  {
    id: "drink-1_0",
    name: "1.0L Soft Drink",
    description: "1.0L chilled bottle of soft drink.",
    price: 170,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
  {
    id: "drink-500",
    name: "500ml Soft Drink",
    description: "500ml single-serve chilled cold drink.",
    price: 110,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
  {
    id: "water-1_5",
    name: "Mineral Water (1.5L)",
    description: "Pure chilled mineral water 1.5L.",
    price: 120,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
  {
    id: "water-500",
    name: "Mineral Water (500ml)",
    description: "500ml pure mineral water bottle.",
    price: 70,
    image:
      "/assets/clean_commercial_product_photograph_of_two_unbranded_dark_cola_bottles_in.png",
    category: "drinks",
  },
];

export const ALL_ITEMS: MenuItem[] = [
  ...DEALS,
  ...SAJJI,
  ...FRIES,
  ...SIDES,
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
    alt: "Fresh Warm Tandoori Naan Flatbread",
  },
  {
    src: "/assets/close_up_editorial_food_photograph_of_three_small_serving_bowls_containing.png",
    alt: "Fresh Raita, Mint Chutney & Salad Bowls",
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

export function whatsappItemLink(name: string, price: number) {
  const text = encodeURIComponent(
    `I'd like to order the ${name} (Rs. ${price.toLocaleString("en-PK")})`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
