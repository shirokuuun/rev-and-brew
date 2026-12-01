// Transcribed from the supplied Rev & Brew menu. Add drink images when available.
// Only drinks explicitly marked on the menu include an Iced / Hot note.
export const coffeeCategories = [
  {
    id: "coffee-classics",
    title: "Coffee Classics",
    items: [
      {
        id: "americano",
        name: "Americano",
        price: 79,
        image: null,
        description: "Espresso diluted with water for a smooth, strong, and clean coffee taste.",
      },
      {
        id: "vanilla-latte",
        name: "Vanilla Latte",
        price: 129,
        note: "Iced / Hot",
        image: null,
        description: "Smooth espresso blended with creamy milk and a hint of sweet vanilla.",
      },
      {
        id: "hazelnut-latte",
        name: "Hazelnut Latte",
        price: 129,
        note: "Iced / Hot",
        image: null,
        description: "Nutty and aromatic espresso drink with steamed milk and hazelnut flavor.",
      },
      {
        id: "spanish-latte",
        name: "Spanish Latte",
        price: 129,
        note: "Iced / Hot",
        image: null,
        description: "Rich espresso with milk and a touch of sweet condensed milk for a creamy finish.",
      },
      {
        id: "caramel-macchiato",
        name: "Caramel Macchiato",
        price: 139,
        note: "Iced / Hot",
        image: null,
        description: "Rich espresso blended with creamy milk and smooth caramel for a perfectly balanced drink.",
      },
    ],
  },
  {
    id: "specialty-signature",
    title: "Specialty / Signature",
    items: [
      {
        id: "mocha-latte",
        name: "Mocha Latte",
        price: 129,
        note: "Iced / Hot",
        image: null,
        description: "A classic mix of espresso, chocolate, and milk, sweet, bold, and indulgent.",
      },
      {
        id: "horchata",
        name: "Horchata",
        price: 119,
        note: "Iced / Hot",
        image: null,
        description: "Cozy blend of espresso, milk, and cinnamon-sweet horchata flavors.",
      },
      {
        id: "peanut-butter-latte",
        name: "Peanut Butter Latte",
        price: 129,
        image: null,
        description: "A rich and creamy espresso blend with smooth peanut butter, creating nutty sweetness.",
      },
      {
        id: "coffee-jelly-latte",
        name: "Coffee Jelly Latte",
        price: 139,
        image: null,
        description: "A classic latte elevated with sweet coffee jelly in every sip.",
      },
      {
        id: "vietnamese-egg-coffee",
        name: "Vietnamese Egg Coffee",
        price: 139,
        image: null,
        description: "A rich espresso drink topped with a velvety, sweet egg cream for a smooth and indulgent finish.",
      },
      {
        id: "orange-americano",
        name: "Orange Americano",
        price: 109,
        image: null,
        description: "A refreshing blend of bold espresso and bright, citrusy orange.",
      },
    ],
  },
  {
    id: "salted-specials",
    title: "Salted Specials",
    items: [
      {
        id: "sea-salt-latte",
        name: "Sea Salt Latte",
        price: 129,
        image: null,
        description: "Smooth espresso and creamy milk topped with lightly salted sweet cream.",
      },
      {
        id: "sea-salt-caramel-latte",
        name: "Sea Salt Caramel Latte",
        price: 139,
        image: null,
        description: "Espresso, creamy milk, and caramel finished with salted sweet cream.",
      },
      {
        id: "sea-salt-matcha",
        name: "Sea Salt Matcha",
        price: 149,
        image: null,
        description: "Earthy matcha meets creamy milk and a subtle touch of sea salt.",
      },
    ],
  },
  {
    id: "matcha-series",
    title: "Matcha Series",
    items: [
      {
        id: "matcha",
        name: "Matcha",
        price: 129,
        note: "Iced / Hot",
        image: null,
        description: "Earthy Japanese green tea blended with milk for a smooth and calming drink.",
      },
      {
        id: "oreo-matcha",
        name: "Oreo Matcha",
        price: 139,
        image: null,
        description: "Creamy matcha blended with milk and crushed Oreo cookies.",
      },
      {
        id: "strawberry-matcha",
        name: "Strawberry Matcha",
        price: 139,
        image: null,
        description: "Strawberry sweetness layered with smooth, earthy matcha.",
      },
    ],
  },
  {
    id: "ube-series",
    title: "Ube Series",
    isNew: true,
    items: [
      {
        id: "ube-cloud",
        name: "Ube Cloud",
        price: 109,
        image: null,
        description: "Creamy ube topped with a light, fluffy cloud of cream.",
      },
      {
        id: "ube-matcha",
        name: "Ube Matcha",
        price: 139,
        image: null,
        description: "Earthy matcha meets the sweet, creamy taste of ube.",
      },
      {
        id: "ube-strawberry",
        name: "Ube Strawberry",
        price: 109,
        image: null,
        description: "Sweet, fruity strawberry blended with creamy ube goodness.",
      },
      {
        id: "choco-ube",
        name: "Choco Ube",
        price: 109,
        image: null,
        description: "Rich chocolate paired with the smooth, sweet flavor of ube.",
      },
    ],
  },
  {
    id: "non-coffee",
    title: "Non-Coffee",
    items: [
      {
        id: "cookies-and-cream",
        name: "Cookies and Cream",
        price: 119,
        image: null,
        description: "Rich chocolate cookie flavors with crushed cookies blended into creamy milk.",
      },
      {
        id: "triple-chocolate",
        name: "Triple Chocolate",
        price: 119,
        image: null,
        description: "Blend of three chocolates for a deep, creamy, and indulgent chocolate drink.",
      },
      {
        id: "choco-hazelnut",
        name: "Choco Hazelnut",
        price: 119,
        image: null,
        description: "Smooth chocolate blended with nutty hazelnut for a rich, indulgent treat.",
      },
      {
        id: "milo-dino",
        name: "Milo Dino",
        price: 99,
        image: null,
        description: "Classic iced Milo for that extra chocolatey kick.",
      },
      {
        id: "strawberry-milk",
        name: "Strawberry Milk",
        price: 99,
        image: null,
        description: "A sweet and creamy milk drink infused with fruity strawberry flavor for a refreshing treat.",
      },
      {
        id: "choco-strawberry",
        name: "Choco Strawberry",
        price: 119,
        image: null,
        description: "A sweet mix of chocolate and strawberry, creamy, fruity, and slightly tangy.",
      },
    ],
  },
];

export const coffeeMenu = coffeeCategories.flatMap((category) => category.items);

export const coffeeAddons = [
  { id: "sub-oat", name: "Sub Oat", price: 30 },
  { id: "espresso-shot", name: "Espresso Shot", price: 30 },
  { id: "extra-syrup", name: "Extra Syrup", price: 25 },
];

export const featuredCoffeeIds = [
  "americano",
  "spanish-latte",
  "caramel-macchiato",
  "vietnamese-egg-coffee",
  "strawberry-matcha",
  "ube-cloud",
  "milo-dino",
];
