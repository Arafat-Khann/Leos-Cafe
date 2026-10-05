function minimalFoodImage(label) {
  const lowerLabel = label.toLowerCase();
  
  // Pizzas
  if (lowerLabel.includes('cheese') || lowerLabel.includes('shahi')) {
    return "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"; // Cheese
  }
  if (lowerLabel.includes('pizza') || lowerLabel.includes('fajita') || lowerLabel.includes('mexican') || lowerLabel.includes('lover')) {
    return "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80"; // Pepperoni / Mixed
  }
  if (lowerLabel.includes('supreme') || lowerLabel.includes('bonfire') || lowerLabel.includes('crust')) {
    return "https://images.unsplash.com/photo-1604381538308-b4241d4b6858?auto=format&fit=crop&w=800&q=80"; // Supreme
  }
  if (lowerLabel.includes('castle') || lowerLabel.includes('boti') || lowerLabel.includes('kabab') || lowerLabel.includes('labistro')) {
    return "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"; // Margherita
  }

  // Burgers
  if (lowerLabel.includes('burger') || lowerLabel.includes('zinger')) {
    return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80";
  }
  // Wings
  if (lowerLabel.includes('wing')) {
    return "https://images.unsplash.com/photo-1569691899455-88464f6d3ab1?auto=format&fit=crop&w=800&q=80";
  }
  // Fries
  if (lowerLabel.includes('fries') || lowerLabel.includes('chips')) {
    return "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=800&q=80";
  }
  // Paratha Roll / Shawarma
  if (lowerLabel.includes('roll') || lowerLabel.includes('shawarma')) {
    return "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80";
  }
  // Pasta
  if (lowerLabel.includes('pasta') || lowerLabel.includes('macaroni')) {
    return "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80";
  }
  // Sides & Add-ons
  if (lowerLabel.includes('bread') || lowerLabel.includes('garlic')) {
    return "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=800&q=80";
  }
  if (lowerLabel.includes('nugget')) {
    return "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80";
  }
  if (lowerLabel.includes('salad')) {
    return "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80";
  }
  if (lowerLabel.includes('drink') || lowerLabel.includes('pepsi') || lowerLabel.includes('coke') || lowerLabel.includes('water')) {
    return "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80";
  }
  
  // Deals
  if (lowerLabel.includes('deal')) {
    return "https://images.unsplash.com/photo-1594998893017-36147cbcae05?auto=format&fit=crop&w=800&q=80";
  }

  // Catch-all delicious food image fallback
  return "https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=800&q=80";
}

function pizzaImage(flavorId) {
  return "assets/images/menu/" + flavorId + ".png";
}

const menuItems = [
  {
    id: "pizza-fajita-s",
    name: "Chicken Fajita Pizza (Small)",
    category: "Pizza",
    price: 500,
    image: "assets/images/menu/pizza-fajita.png",
    bestSeller: true,
  },
  {
    id: "pizza-fajita-m",
    name: "Chicken Fajita Pizza (Medium)",
    category: "Pizza",
    price: 1150,
    image: "assets/images/menu/pizza-fajita.png",
    bestSeller: false,
  },
  {
    id: "pizza-fajita-l",
    name: "Chicken Fajita Pizza (Large)",
    category: "Pizza",
    price: 1450,
    image: "assets/images/menu/pizza-fajita.png",
    bestSeller: false,
  },
  {
    id: "pizza-cheese-lover-s",
    name: "Cheese Lover Pizza (Small)",
    category: "Pizza",
    price: 500,
    image: "assets/images/menu/pizza-cheese-lover.png",
    bestSeller: true,
  },
  {
    id: "pizza-cheese-lover-m",
    name: "Cheese Lover Pizza (Medium)",
    category: "Pizza",
    price: 1150,
    image: "assets/images/menu/pizza-cheese-lover.png",
    bestSeller: false,
  },
  {
    id: "pizza-cheese-lover-l",
    name: "Cheese Lover Pizza (Large)",
    category: "Pizza",
    price: 1450,
    image: "assets/images/menu/pizza-cheese-lover.png",
    bestSeller: false,
  },
  {
    id: "pizza-mexican-s",
    name: "Tex-Mexican Pizza (Small)",
    category: "Pizza",
    price: 500,
    image: "assets/images/menu/pizza-mexican.png",
    bestSeller: false,
  },
  {
    id: "pizza-mexican-m",
    name: "Tex-Mexican Pizza (Medium)",
    category: "Pizza",
    price: 1150,
    image: "assets/images/menu/pizza-mexican.png",
    bestSeller: false,
  },
  {
    id: "pizza-mexican-l",
    name: "Tex-Mexican Pizza (Large)",
    category: "Pizza",
    price: 1450,
    image: "assets/images/menu/pizza-mexican.png",
    bestSeller: false,
  },
  {
    id: "pizza-bonfire-s",
    name: "Bonfire Pizza (Small)",
    category: "Pizza",
    price: 500,
    image: "assets/images/menu/pizza-bonfire.png",
    bestSeller: false,
  },
  {
    id: "pizza-bonfire-m",
    name: "Bonfire Pizza (Medium)",
    category: "Pizza",
    price: 1150,
    image: "assets/images/menu/pizza-bonfire.png",
    bestSeller: false,
  },
  {
    id: "pizza-bonfire-l",
    name: "Bonfire Pizza (Large)",
    category: "Pizza",
    price: 1450,
    image: "assets/images/menu/pizza-bonfire.png",
    bestSeller: false,
  },
  {
    id: "pizza-supreme-s",
    name: "Supreme Pizza (Small)",
    category: "Pizza",
    price: 500,
    image: "assets/images/menu/pizza-supreme.png",
    bestSeller: false,
  },
  {
    id: "pizza-supreme-m",
    name: "Supreme Pizza (Medium)",
    category: "Pizza",
    price: 1150,
    image: "assets/images/menu/pizza-supreme.png",
    bestSeller: false,
  },
  {
    id: "pizza-supreme-l",
    name: "Supreme Pizza (Large)",
    category: "Pizza",
    price: 1450,
    image: "assets/images/menu/pizza-supreme.png",
    bestSeller: false,
  },
  {
    id: "pizza-chicken-lover-s",
    name: "Chicken Lover Pizza (Small)",
    category: "Pizza",
    price: 500,
    image: "assets/images/menu/pizza-chicken-lover.png",
    bestSeller: false,
  },
  {
    id: "pizza-chicken-lover-m",
    name: "Chicken Lover Pizza (Medium)",
    category: "Pizza",
    price: 1150,
    image: "assets/images/menu/pizza-chicken-lover.png",
    bestSeller: false,
  },
  {
    id: "pizza-chicken-lover-l",
    name: "Chicken Lover Pizza (Large)",
    category: "Pizza",
    price: 1450,
    image: "assets/images/menu/pizza-chicken-lover.png",
    bestSeller: false,
  },
  {
    id: "pizza-malai-boti-s",
    name: "Malai Boti Pizza (Small)",
    category: "Pizza",
    price: 550,
    image: "assets/images/menu/pizza-malai-boti.png",
    bestSeller: false,
  },
  {
    id: "pizza-malai-boti-m",
    name: "Malai Boti Pizza (Medium)",
    category: "Pizza",
    price: 1250,
    image: "assets/images/menu/pizza-malai-boti.png",
    bestSeller: false,
  },
  {
    id: "pizza-malai-boti-l",
    name: "Malai Boti Pizza (Large)",
    category: "Pizza",
    price: 1650,
    image: "assets/images/menu/pizza-malai-boti.png",
    bestSeller: false,
  },
  {
    id: "pizza-behari-kabab-s",
    name: "Behari Kabab Pizza (Small)",
    category: "Pizza",
    price: 550,
    image: "assets/images/menu/pizza-behari-kabab.png",
    bestSeller: false,
  },
  {
    id: "pizza-behari-kabab-m",
    name: "Behari Kabab Pizza (Medium)",
    category: "Pizza",
    price: 1250,
    image: "assets/images/menu/pizza-behari-kabab.png",
    bestSeller: false,
  },
  {
    id: "pizza-behari-kabab-l",
    name: "Behari Kabab Pizza (Large)",
    category: "Pizza",
    price: 1650,
    image: "assets/images/menu/pizza-behari-kabab.png",
    bestSeller: false,
  },
  {
    id: "pizza-cheese-crust-s",
    name: "Cheese Crust Pizza (Small)",
    category: "Pizza",
    price: 550,
    image: "assets/images/menu/pizza-cheese-crust.png",
    bestSeller: true,
  },
  {
    id: "pizza-cheese-crust-m",
    name: "Cheese Crust Pizza (Medium)",
    category: "Pizza",
    price: 1250,
    image: "assets/images/menu/pizza-cheese-crust.png",
    bestSeller: false,
  },
  {
    id: "pizza-cheese-crust-l",
    name: "Cheese Crust Pizza (Large)",
    category: "Pizza",
    price: 1650,
    image: "assets/images/menu/pizza-cheese-crust.png",
    bestSeller: false,
  },
  {
    id: "pizza-white-castle-s",
    name: "White Castle Pizza (Small)",
    category: "Pizza",
    price: 550,
    image: "assets/images/menu/pizza-white-castle.png",
    bestSeller: false,
  },
  {
    id: "pizza-white-castle-m",
    name: "White Castle Pizza (Medium)",
    category: "Pizza",
    price: 1250,
    image: "assets/images/menu/pizza-white-castle.png",
    bestSeller: false,
  },
  {
    id: "pizza-white-castle-l",
    name: "White Castle Pizza (Large)",
    category: "Pizza",
    price: 1650,
    image: "assets/images/menu/pizza-white-castle.png",
    bestSeller: false,
  },
  {
    id: "pizza-kabab-crust-s",
    name: "Kabab Crust Pizza (Small)",
    category: "Pizza",
    price: 550,
    image: "assets/images/menu/pizza-kabab-crust.png",
    bestSeller: false,
  },
  {
    id: "pizza-kabab-crust-m",
    name: "Kabab Crust Pizza (Medium)",
    category: "Pizza",
    price: 1250,
    image: "assets/images/menu/pizza-kabab-crust.png",
    bestSeller: false,
  },
  {
    id: "pizza-kabab-crust-l",
    name: "Kabab Crust Pizza (Large)",
    category: "Pizza",
    price: 1650,
    image: "assets/images/menu/pizza-kabab-crust.png",
    bestSeller: false,
  },
  {
    id: "pizza-shahi-s",
    name: "Shahi Pizza (Small)",
    category: "Pizza",
    price: 550,
    image: "assets/images/menu/pizza-shahi.png",
    bestSeller: false,
  },
  {
    id: "pizza-shahi-m",
    name: "Shahi Pizza (Medium)",
    category: "Pizza",
    price: 1250,
    image: "assets/images/menu/pizza-shahi.png",
    bestSeller: false,
  },
  {
    id: "pizza-shahi-l",
    name: "Shahi Pizza (Large)",
    category: "Pizza",
    price: 1650,
    image: "assets/images/menu/pizza-shahi.png",
    bestSeller: false,
  },
  {
    id: "pizza-labistro-s",
    name: "Labistro Pizza (Small)",
    category: "Pizza",
    price: 550,
    image: "assets/images/menu/pizza-labistro.png",
    bestSeller: false,
  },
  {
    id: "pizza-labistro-m",
    name: "Labistro Pizza (Medium)",
    category: "Pizza",
    price: 1250,
    image: "assets/images/menu/pizza-labistro.png",
    bestSeller: false,
  },
  {
    id: "pizza-labistro-l",
    name: "Labistro Pizza (Large)",
    category: "Pizza",
    price: 1650,
    image: "assets/images/menu/pizza-labistro.png",
    bestSeller: false,
  },
  {
    id: "pizza-crown-crust-m",
    name: "Crown Crust Pizza (Medium)",
    category: "Pizza",
    price: 1250,
    image: "assets/images/menu/pizza-crown-crust.png",
    bestSeller: true,
  },
  {
    id: "pizza-crown-crust-l",
    name: "Crown Crust Pizza (Large)",
    category: "Pizza",
    price: 1650,
    image: "assets/images/menu/pizza-crown-crust.png",
    bestSeller: true,
  },
  {
    id: "burger-zinger",
    name: "Zinger Burger",
    category: "Burgers",
    price: 440,
    image: "assets/images/menu/burger-zinger.png",
    bestSeller: true,
  },
  {
    id: "burger-chappli",
    name: "Chappli Kabab Burger",
    category: "Burgers",
    price: 300,
    image: "assets/images/menu/burger-chappli.png",
    bestSeller: false,
  },
  {
    id: "burger-special-zinger",
    name: "Leo's Cafe Special Zinger",
    category: "Burgers",
    price: 500,
    image: "assets/images/menu/burger-special-zinger.png",
    bestSeller: true,
  },
  {
    id: "burger-chicken-pattie",
    name: "Chicken Pattie Burger",
    category: "Burgers",
    price: 300,
    image: "assets/images/menu/burger-chicken-pattie.png",
    bestSeller: false,
  },
  {
    id: "burger-tower-classic",
    name: "Tower Burger",
    category: "Burgers",
    price: 550,
    image: "assets/images/menu/burger-tower-classic.png",
    bestSeller: false,
  },
  {
    id: "burger-tower",
    name: "Zinger Tower Burger",
    category: "Burgers",
    price: 600,
    image: "assets/images/menu/burger-tower.png",
    bestSeller: true,
  },
  {
    id: "burger-pizza",
    name: "Pizza Burger",
    category: "Burgers",
    price: 450,
    image: "assets/images/menu/burger-pizza.png",
    bestSeller: false,
  },
  {
    id: "sides-strip",
    name: "Zinger Strip (Boneless)",
    category: "Sides",
    price: 240,
    image: "assets/images/menu/sides-strip.png",
    bestSeller: false,
  },
  {
    id: "sides-nuggets",
    name: "Chicken Nuggets (5 pcs)",
    category: "Sides",
    price: 240,
    image: "assets/images/menu/sides-nuggets.png",
    bestSeller: false,
  },
  {
    id: "sides-oven-wings",
    name: "Oven Baked Wings (8 pcs)",
    category: "Wings",
    price: 470,
    image: "assets/images/menu/sides-oven-wings.png",
    bestSeller: false,
  },
  {
    id: "sides-hot-wings",
    name: "Hot Wings (8 pcs)",
    category: "Wings",
    price: 470,
    image: "assets/images/menu/sides-hot-wings.png",
    bestSeller: false,
  },
  {
    id: "roll-tikka",
    name: "Tikka Roll",
    category: "Paratha Roll",
    price: 300,
    image: "assets/images/menu/roll-tikka.png",
    bestSeller: false,
  },
  {
    id: "roll-chappli",
    name: "Chappli Kabab",
    category: "Paratha Roll",
    price: 300,
    image: "assets/images/menu/roll-chappli.png",
    bestSeller: false,
  },
  {
    id: "roll-bihari",
    name: "Bihari Tortilla",
    category: "Paratha Roll",
    price: 470,
    image: "assets/images/menu/roll-bihari.png",
    bestSeller: true,
  },
  {
    id: "roll-twister",
    name: "Twister Roll",
    category: "Paratha Roll",
    price: 300,
    image: "assets/images/menu/roll-twister.png",
    bestSeller: false,
  },
  {
    id: "roll-chicken-patty",
    name: "Chicken Patty Roll",
    category: "Paratha Roll",
    price: 300,
    image: "assets/images/menu/roll-chicken-patty.png",
    bestSeller: false,
  },
  {
    id: "roll-seekh-kabab",
    name: "Seekh Kabab Roll",
    category: "Paratha Roll",
    price: 300,
    image: "assets/images/menu/roll-seekh-kabab.png",
    bestSeller: false,
  },
  {
    id: "fries-salted",
    name: "Salted Fries (300g)",
    category: "Fries",
    price: 300,
    image: "assets/images/menu/fries-salted.png",
    bestSeller: false,
  },
  {
    id: "fries-loaded",
    name: "Loaded Fries (300g)",
    category: "Fries",
    price: 470,
    image: "assets/images/menu/fries-loaded.png",
    bestSeller: true,
  },
  {
    id: "fries-cheese",
    name: "Cheese Fries (300g)",
    category: "Fries",
    price: 520,
    image: "assets/images/menu/fries-cheese.png",
    bestSeller: false,
  },
  {
    id: "pasta-crunchy-small",
    name: "Crunchy Pasta (Small)",
    category: "Pasta",
    price: 400,
    image: "assets/images/menu/pasta-crunchy.png",
    bestSeller: false,
  },
  {
    id: "pasta-crunchy-large",
    name: "Crunchy Pasta (Large)",
    category: "Pasta",
    price: 750,
    image: "assets/images/menu/pasta-crunchy.png",
    bestSeller: true,
  },
  {
    id: "pasta-leos-special-small",
    name: "Leo's Special Pasta (Small)",
    category: "Pasta",
    price: 450,
    image: "assets/images/menu/pasta-leos-special.png",
    bestSeller: false,
  },
  {
    id: "pasta-leos-special-large",
    name: "Leo's Special Pasta (Large)",
    category: "Pasta",
    price: 800,
    image: "assets/images/menu/pasta-leos-special.png",
    bestSeller: false,
  },
  {
    id: "addon-cheese-slice",
    name: "Cheese Slice",
    category: "Add-ons",
    price: 40,
    image: "assets/images/menu/addon-cheese-slice.png",
    bestSeller: false,
  },
  {
    id: "addon-white-sauce",
    name: "White Sauce",
    category: "Add-ons",
    price: 50,
    image: "assets/images/menu/addon-white-sauce.png",
    bestSeller: false,
  },
  {
    id: "addon-labistro-sauce",
    name: "Labistro Sauce",
    category: "Add-ons",
    price: 50,
    image: "assets/images/menu/addon-labistro-sauce.png",
    bestSeller: false,
  },
  {
    id: "deal-1",
    name: "Deal 1 (1 Zinger Burger + 5 Pcs Nuggets)",
    category: "Deals",
    price: 640,
    image: "assets/images/menu/deal-1.png",
    bestSeller: true,
  },
  {
    id: "deal-2",
    name: "Deal 2 (3 Zinger Burgers + 1L Drink)",
    category: "Deals",
    price: 1430,
    image: "assets/images/menu/deal-2.png",
    bestSeller: true,
  },
  {
    id: "deal-3",
    name: "Deal 3 (2 Medium Pizza + 1.5L Drink)",
    category: "Deals",
    price: 2400,
    image: "assets/images/menu/deal-3.png",
    bestSeller: true,
  },
  {
    id: "deal-4",
    name: "Deal 4 (2 Small Pizza + 2 Zinger Burger + 1L Drink)",
    category: "Deals",
    price: 1950,
    image: "assets/images/menu/deal-4.png",
    bestSeller: true,
  },
  {
    id: "deal-5",
    name: "Deal 5 (1 Large Pizza + Oven Baked Wing 8 Pcs + 1.5L Drink)",
    category: "Deals",
    price: 2060,
    image: "assets/images/menu/deal-5.png",
    bestSeller: true,
  },
  {
    id: "deal-6",
    name: "Deal 6 (2 Large Pizza + 1.5L Drink)",
    category: "Deals",
    price: 2990,
    image: "assets/images/menu/deal-6.png",
    bestSeller: true,
  },
];

const WHATSAPP_NUMBER = "923470390716";

const regularPizzaOrder = [
  "pizza-fajita",
  "pizza-bonfire",
  "pizza-supreme",
  "pizza-chicken-lover",
  "pizza-cheese-lover",
  "pizza-mexican",
];

const premiumPizzaOrder = [
  "pizza-white-castle",
  "pizza-malai-boti",
  "pizza-behari-kabab",
  "pizza-cheese-crust",
  "pizza-kabab-crust",
  "pizza-shahi",
  "pizza-labistro",
  "pizza-crown-crust",
];

const menuSectionState = {
  "regular-pizza": false,
  "premium-pizza": false,
  burgers: false,
  deals: false,
};

const MENU_VISIBLE_LIMIT = 3;

function getSizeRank(name) {
  if (name.includes("(Small)")) return 1;
  if (name.includes("(Medium)")) return 2;
  if (name.includes("(Large)")) return 3;
  return 4;
}

function getPizzaRank(itemId, pizzaOrder) {
  const index = pizzaOrder.findIndex((prefix) => itemId.startsWith(prefix));
  return index === -1 ? 999 : index;
}

function getMenuSectionOrder(item) {
  if (regularPizzaOrder.some((prefix) => item.id.startsWith(prefix))) {
    return { section: 1, rank: getPizzaRank(item.id, regularPizzaOrder), sizeRank: getSizeRank(item.name) };
  }

  if (premiumPizzaOrder.some((prefix) => item.id.startsWith(prefix))) {
    return { section: 2, rank: getPizzaRank(item.id, premiumPizzaOrder), sizeRank: getSizeRank(item.name) };
  }

  if (item.id.startsWith("burger-")) {
    return { section: 3, rank: 0, sizeRank: 0 };
  }

  if (item.id.startsWith("deal-")) {
    return { section: 4, rank: Number(item.id.replace("deal-", "")) || 99, sizeRank: 0 };
  }

  return { section: 99, rank: 0, sizeRank: 0 };
}

function getSortedMenuItems() {
  return [...menuItems].sort((a, b) => {
    const aOrder = getMenuSectionOrder(a);
    const bOrder = getMenuSectionOrder(b);

    if (aOrder.section !== bOrder.section) return aOrder.section - bOrder.section;
    if (aOrder.rank !== bOrder.rank) return aOrder.rank - bOrder.rank;
    if (aOrder.sizeRank !== bOrder.sizeRank) return aOrder.sizeRank - bOrder.sizeRank;

    return a.name.localeCompare(b.name);
  });
}

function buildMenuCard(item) {
  return `
    <div class="col-12 col-sm-6 col-lg-4">
      <article class="menu-card">
        <img loading="lazy" src="${item.image}" alt="${item.name}" />
        <div class="menu-card-body">
          <p class="menu-title">${item.name}</p>
          <small>${item.category}</small>
          <div class="menu-meta">
            <span class="menu-price">${formatPrice(item.price)}</span>
            <button class="btn btn-primary btn-sm add-to-cart" data-id="${item.id}">Add to Cart</button>
          </div>
        </div>
      </article>
    </div>
  `;
}

function getPizzaFlavors(type) {
  const orderArray = type === "regular" ? regularPizzaOrder : premiumPizzaOrder;
  const pizzaItems = getSortedMenuItems().filter((item) =>
    orderArray.some((prefix) => item.id.startsWith(prefix))
  );
  const flavors = new Map();

  pizzaItems.forEach((item) => {
    const baseId = item.id.replace(/-(s|m|l)$/, "");
    const baseName = item.name.replace(/ \((Small|Medium|Large)\)$/, "");

    if (!flavors.has(baseId)) {
      flavors.set(baseId, {
        id: baseId,
        name: baseName,
        category: item.category,
        image: pizzaImage(baseId),
        bestSeller: item.bestSeller,
        variants: [],
      });
    }

    const sizeMatch = item.name.match(/\((Small|Medium|Large)\)$/);
    const size = sizeMatch ? sizeMatch[1] : "Regular";
    flavors.get(baseId).variants.push({ id: item.id, size, price: item.price });
  });

  return Array.from(flavors.values());
}

function buildPizzaCard(flavor) {
  const minPrice = Math.min(...flavor.variants.map((v) => v.price));
  const sizeLabel = flavor.variants.map((v) => v.size).join(" / ");
  return `
    <div class="col-12 col-sm-6 col-lg-4">
      <article class="menu-card">
        <img loading="lazy" src="${flavor.image}" alt="${flavor.name}" />
        <div class="menu-card-body">
          <p class="menu-title">${flavor.name}</p>
          <small>Pizza &bull; ${sizeLabel}</small>
          <div class="menu-meta">
            <span class="menu-price">From ${formatPrice(minPrice)}</span>
            <button class="btn btn-primary btn-sm choose-size" data-flavor-id="${flavor.id}">
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    </div>
  `;
}

function openSizePicker(flavorId) {
  const flavor = getPizzaFlavors().find((f) => f.id === flavorId);
  if (!flavor) return;

  document.getElementById("sizePickerLabel").textContent = flavor.name;
  document.getElementById("sizePickerOptions").innerHTML = flavor.variants
    .map(
      (v) => `
      <div class="size-option">
        <div class="size-option-info">
          <span class="size-option-name">${v.size}</span>
          <span class="size-option-price">${formatPrice(v.price)}</span>
        </div>
        <button class="btn btn-primary btn-sm add-to-cart size-add-btn" data-id="${v.id}">
          Add to Cart
        </button>
      </div>
    `
    )
    .join("");

  bootstrap.Modal.getOrCreateInstance(document.getElementById("sizePicker")).show();
}

function getMenuSectionItems(sectionKey) {
  const allSortedItems = getSortedMenuItems();

  if (sectionKey === "burgers") {
    return allSortedItems.filter((item) => item.id.startsWith("burger-"));
  }

  if (sectionKey === "deals") {
    return allSortedItems.filter((item) => item.id.startsWith("deal-"));
  }

  return [];
}

function renderMenuSection(sectionKey) {
  const container = document.getElementById(`menuSection-${sectionKey}`);
  const toggleButton = document.querySelector(`.toggle-menu-section[data-section="${sectionKey}"]`);
  if (!container || !toggleButton) return;

  const isPizza = sectionKey === "regular-pizza" || sectionKey === "premium-pizza";
  const pizzaType = sectionKey === "regular-pizza" ? "regular" : "premium";
  const items = isPizza ? getPizzaFlavors(pizzaType) : getMenuSectionItems(sectionKey);
  const isExpanded = menuSectionState[sectionKey];
  const visibleItems = isExpanded ? items : items.slice(0, MENU_VISIBLE_LIMIT);

  container.innerHTML = isPizza
    ? visibleItems.map((flavor) => buildPizzaCard(flavor)).join("")
    : visibleItems.map((item) => buildMenuCard(item)).join("");

  if (items.length <= MENU_VISIBLE_LIMIT) {
    toggleButton.classList.add("d-none");
    return;
  }

  toggleButton.classList.remove("d-none");
  toggleButton.textContent = isExpanded ? "Show Less" : `Show More (${items.length - MENU_VISIBLE_LIMIT})`;
}

function renderMenu() {
  renderMenuSection("regular-pizza");
  renderMenuSection("premium-pizza");
  renderMenuSection("burgers");
  renderMenuSection("deals");
}

function renderBestSellers() {
  const bestSellerGrid = document.getElementById("bestSellerGrid");
  if (!bestSellerGrid) return;

  const bestSellers = menuItems.filter((item) => item.bestSeller).slice(0, 4);
  bestSellerGrid.innerHTML = bestSellers
    .map(
      (item, index) => `
      <div class="col-12 col-md-6 col-xl-3">
        <article class="best-seller-card" style="animation-delay:${index * 0.1}s">
          <span class="best-badge">Top Pick</span>
          <img loading="lazy" src="${item.image}" alt="${item.name}" />
          <div class="best-seller-body">
            <p class="best-title">${item.name}</p>
            <div class="menu-meta">
              <span class="best-price">${formatPrice(item.price)}</span>
              <button class="btn btn-primary btn-sm add-to-cart" data-id="${item.id}">Add to Cart</button>
            </div>
          </div>
        </article>
      </div>
    `
    )
    .join("");
}

function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  if (!cartCount) return;

  const totals = getCartTotals();
  cartCount.textContent = totals.totalItems;
}

function renderCartCanvas() {
  const cartItemsWrap = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  if (!cartItemsWrap || !cartTotal) return;

  const cart = getCart();
  if (cart.length === 0) {
    cartItemsWrap.innerHTML = '<div class="empty-state">Your cart is empty.</div>';
    cartTotal.textContent = formatPrice(0);
    updateCartCount();
    return;
  }

  cartItemsWrap.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-name">${item.name}</div>
          <div>${formatPrice(item.price)} each</div>
          <button class="remove-item" data-remove="${item.id}" type="button">Remove</button>
        </div>
        <div class="text-end">
          <div class="qty-actions">
            <button class="qty-btn" type="button" data-qty="-1" data-id="${item.id}">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn" type="button" data-qty="1" data-id="${item.id}">+</button>
          </div>
          <div class="fw-bold mt-2">${formatPrice(item.price * item.quantity)}</div>
        </div>
      </div>
    `
    )
    .join("");

  cartTotal.textContent = formatPrice(getCartTotals().totalPrice);
  updateCartCount();
}

function bindCartEvents() {
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest(".add-to-cart");
    if (addButton) {
      const item = menuItems.find((menuItem) => menuItem.id === addButton.dataset.id);
      if (item) {
        addToCart(item);
        renderCartCanvas();
      }
    }

    const chooseSizeButton = event.target.closest(".choose-size");
    if (chooseSizeButton) {
      openSizePicker(chooseSizeButton.dataset.flavorId);
    }

    const sizeAddButton = event.target.closest(".size-add-btn");
    if (sizeAddButton) {
      bootstrap.Modal.getInstance(document.getElementById("sizePicker"))?.hide();
    }

    const toggleButton = event.target.closest(".toggle-menu-section");
    if (toggleButton) {
      const sectionKey = toggleButton.dataset.section;
      menuSectionState[sectionKey] = !menuSectionState[sectionKey];
      renderMenuSection(sectionKey);
    }

    const qtyButton = event.target.closest(".qty-btn");
    if (qtyButton) {
      updateQuantity(qtyButton.dataset.id, Number(qtyButton.dataset.qty));
      renderCartCanvas();
    }

    const removeButton = event.target.closest(".remove-item");
    if (removeButton) {
      removeFromCart(removeButton.dataset.remove);
      renderCartCanvas();
    }
  });

  const clearButton = document.getElementById("clearCart");
  if (clearButton) {
    clearButton.addEventListener("click", () => {
      clearCart();
      renderCartCanvas();
    });
  }
}

function renderCheckoutSummary() {
  const checkoutItems = document.getElementById("checkoutItems");
  const checkoutTotal = document.getElementById("checkoutTotal");
  if (!checkoutItems || !checkoutTotal) return;

  const cart = getCart();
  if (cart.length === 0) {
    checkoutItems.innerHTML =
      '<div class="empty-state">No items in cart. <a href="index.html#menu">Add items first.</a></div>';
    checkoutTotal.textContent = formatPrice(0);
    return;
  }

  checkoutItems.innerHTML = cart
    .map(
      (item) => `
      <div class="checkout-item">
        <span>${item.name} x${item.quantity}</span>
        <strong>${formatPrice(item.price * item.quantity)}</strong>
      </div>
    `
    )
    .join("");

  checkoutTotal.textContent = formatPrice(getCartTotals().totalPrice);
}

function bindCheckoutForm() {
  const form = document.getElementById("checkoutForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const cart = getCart();
    const errorWrap = document.getElementById("checkoutError");
    const customer = {
      name: document.getElementById("customerName").value.trim(),
      phone: document.getElementById("customerPhone").value.trim(),
      address: document.getElementById("customerAddress").value.trim(),
    };

    if (!customer.name || !customer.phone || !customer.address) {
      errorWrap.textContent = "Please fill in all checkout fields.";
      return;
    }

    if (cart.length === 0) {
      errorWrap.textContent = "Your cart is empty. Add items before checkout.";
      return;
    }

    const totalPrice = getCartTotals().totalPrice;
    const message = buildWhatsappMessage(customer, cart, totalPrice);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    clearCart();
    window.open(whatsappUrl, "_blank");
    window.location.href = "index.html";
  });
}

function handleHeaderState() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function init() {
  renderMenu();
  renderBestSellers();
  bindCartEvents();
  renderCartCanvas();
  renderCheckoutSummary();
  bindCheckoutForm();
  handleHeaderState();
}

document.addEventListener("DOMContentLoaded", init);
