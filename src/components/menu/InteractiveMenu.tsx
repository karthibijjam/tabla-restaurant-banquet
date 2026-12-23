"use client";

import { useState, useMemo } from "react";
import { Search, Flame, Sparkles } from "lucide-react";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";

export interface MenuItem {
  id: string;
  name: string;
  category:
    | "Hyderabadi Biryani"
    | "Tandoor & Kebabs"
    | "Andhra & South Indian"
    | "North Indian & Mughlai"
    | "Chinese & Oriental"
    | "Desserts & Beverages";
  type: "veg" | "non-veg";
  price: number;
  bestseller?: boolean;
  spicy?: boolean;
  description: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: "chicken-dum-biryani",
    name: "Hyderabadi Chicken Dum Biryani",
    category: "Hyderabadi Biryani",
    type: "non-veg",
    price: 310,
    bestseller: true,
    spicy: true,
    description:
      "Slow-cooked saffron basmati rice layered with tender marinated chicken, fried onions, and royal Nizami spices.",
  },
  {
    id: "fry-piece-biryani",
    name: "Tabla Special Chicken Fry Piece Biryani",
    category: "Hyderabadi Biryani",
    type: "non-veg",
    price: 340,
    bestseller: true,
    spicy: true,
    description:
      "Our signature Kukatpally favorite: aromatic dum rice topped with crispy spiced Andhra-style chicken fry pieces.",
  },
  {
    id: "mutton-dum-biryani",
    name: "Royal Mutton Dum Biryani",
    category: "Hyderabadi Biryani",
    type: "non-veg",
    price: 390,
    bestseller: true,
    description:
      "Succulent bone-in mutton slow-steamed in sealed handi with aged basmati, ghee, and fresh mint.",
  },
  {
    id: "veg-dum-biryani",
    name: "Subz Hyderabadi Dum Biryani",
    category: "Hyderabadi Biryani",
    type: "veg",
    price: 250,
    description:
      "Garden vegetables, paneer cubes, and cashews simmered with aromatic whole spices and saffron rice.",
  },
  {
    id: "loose-prawns",
    name: "Crispy Andhra Loose Prawns",
    category: "Tandoor & Kebabs",
    type: "non-veg",
    price: 360,
    bestseller: true,
    spicy: true,
    description:
      "Golden-fried prawns tossed with curry leaves, crushed garlic, green chilies, and roasted spices.",
  },
  {
    id: "murgh-malai-kebab",
    name: "Murgh Malai Tikka Kebab",
    category: "Tandoor & Kebabs",
    type: "non-veg",
    price: 320,
    description:
      "Charcoal-grilled boneless chicken marinated in cream cheese, cardamom, and white pepper.",
  },
  {
    id: "paneer-tikka",
    name: "Classic Achari Paneer Tikka",
    category: "Tandoor & Kebabs",
    type: "veg",
    price: 270,
    bestseller: true,
    description:
      "Cottage cheese cubes marinated in pickled spices and yogurt, roasted in our clay tandoor.",
  },
  {
    id: "guthi-vankaya",
    name: "Guthi Vankaya Kura (Stuffed Brinjal)",
    category: "Andhra & South Indian",
    type: "veg",
    price: 240,
    bestseller: true,
    spicy: true,
    description:
      "Traditional Andhra baby brinjals stuffed with roasted peanut, sesame, and tamarind masala.",
  },
  {
    id: "andhra-chicken-curry",
    name: "Kodi Kura (Andhra Chicken Curry)",
    category: "Andhra & South Indian",
    type: "non-veg",
    price: 295,
    spicy: true,
    description:
      "Homestyle spicy Andhra chicken simmered with freshly ground coriander, curry leaves, and red chilies.",
  },
  {
    id: "butter-chicken",
    name: "Murgh Makhani (Classic Butter Chicken)",
    category: "North Indian & Mughlai",
    type: "non-veg",
    price: 310,
    bestseller: true,
    description:
      "Tandoor-roasted chicken tikka simmered in velvety tomato-butter gravy finished with kasuri methi.",
  },
  {
    id: "paneer-butter-masala",
    name: "Paneer Butter Masala",
    category: "North Indian & Mughlai",
    type: "veg",
    price: 265,
    description:
      "Soft paneer cubes in rich creamy cashew-tomato gravy, paired best with butter naan.",
  },
  {
    id: "dragon-chicken",
    name: "Wok-Tossed Dragon Chicken",
    category: "Chinese & Oriental",
    type: "non-veg",
    price: 290,
    spicy: true,
    description:
      "Crispy chicken strips tossed in fiery red chili-garlic sauce with roasted cashews and bell peppers.",
  },
  {
    id: "veg-manchurian",
    name: "Classic Veg Manchurian",
    category: "Chinese & Oriental",
    type: "veg",
    price: 220,
    description:
      "Crisp vegetable dumplings glazed in savory soy-ginger-garlic reduction.",
  },
  {
    id: "double-ka-meetha",
    name: "Shahi Double Ka Meetha",
    category: "Desserts & Beverages",
    type: "veg",
    price: 140,
    bestseller: true,
    description:
      "Hyderabadi royal bread pudding soaked in saffron-cardamom milk and topped with pistachios.",
  },
  {
    id: "gulab-jamun",
    name: "Warm Gulab Jamun with Vanilla Ice Cream",
    category: "Desserts & Beverages",
    type: "veg",
    price: 150,
    description:
      "Golden khoya dumplings in rose-scented syrup served with chilled vanilla bean scoop.",
  },
];

const CATEGORIES = [
  "All",
  "Hyderabadi Biryani",
  "Tandoor & Kebabs",
  "Andhra & South Indian",
  "North Indian & Mughlai",
  "Chinese & Oriental",
  "Desserts & Beverages",
] as const;

export function InteractiveMenu() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "non-veg">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchDiet = dietFilter === "all" || item.type === dietFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchDiet && matchSearch;
    });
  }, [selectedCategory, dietFilter, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="rounded-sm border border-gold/30 bg-surface p-5 shadow-md">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Search */}
          <div className="relative flex-1 md:max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Biryani, Kebab, Andhra..."
              aria-label="Search menu dishes"
              className="w-full rounded-sm border border-gold/30 bg-background py-2 pl-9 pr-3 text-sm focus:border-gold focus:outline-none"
            />
          </div>

          {/* Diet Filter Pills */}
          <div className="flex items-center gap-2">
            {(
              [
                { id: "all", label: "All Dishes" },
                { id: "veg", label: "Pure Veg" },
                { id: "non-veg", label: "Non-Veg" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDietFilter(opt.id)}
                className={`rounded-sm border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  dietFilter === opt.id
                    ? "border-burgundy bg-burgundy text-white"
                    : "border-gold/30 bg-background text-foreground hover:border-gold"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-gold/15 pt-4">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === category
                  ? "bg-gold text-surface-dark font-semibold"
                  : "bg-background text-muted hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <p className="rounded-sm border border-gold/25 bg-surface p-8 text-center text-sm text-muted">
          No dishes match your current filter. Try clearing your search or
          selecting &ldquo;All&rdquo;.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <Tilt3DCard
              key={item.id}
              className="flex h-full flex-col justify-between rounded-sm border border-gold/30 bg-surface p-5 shadow-sm hover:border-gold hover:shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {/* Veg / Non-Veg Indicator */}
                    <span
                      title={item.type === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border ${
                        item.type === "veg"
                          ? "border-emerald-700"
                          : "border-red-700"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          item.type === "veg" ? "bg-emerald-700" : "bg-red-700"
                        }`}
                      />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                      {item.category}
                    </span>
                  </div>
                  <span className="font-serif text-lg font-bold text-burgundy">
                    ₹{item.price}
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-xl font-bold text-foreground">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>

              {(item.bestseller || item.spicy) && (
                <div className="mt-4 flex flex-wrap gap-2 border-t border-gold/15 pt-3">
                  {item.bestseller && (
                    <span className="inline-flex items-center gap-1 rounded-sm bg-gold/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-burgundy">
                      <Sparkles className="h-3 w-3 text-gold" />
                      <span>Chef&apos;s Special</span>
                    </span>
                  )}
                  {item.spicy && (
                    <span className="inline-flex items-center gap-1 rounded-sm bg-red-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
                      <Flame className="h-3 w-3" />
                      <span>Spicy</span>
                    </span>
                  )}
                </div>
              )}
            </Tilt3DCard>
          ))}
        </div>
      )}
    </div>
  );
}
