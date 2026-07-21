const menuData = [
  // --- FOOD CATEGORY ---
{
  id: 1,
  name: "Classic Beef Burger",
  category: "Food",
  price: "$10",
  description: "Flame-grilled beef patty with melted cheddar cheese, fresh lettuce, tomato...",
  image: "/images/classic-beef-burger.JPG",
},

{
  id: 2,
  name: "Chicken Burger",
  category: "Food",
  price: "$7",
  description: "Golden fried chicken breast, crunchy pickles, shredded lettuce, and mayonnaise...",
  image: "/images/chicken-burger.JPG",
},
{
  id: 3,
  name: "Mushroom Swiss Burger",
  category: "Food",
  price: "$11",
  description: "Juicy beef patty topped with sautéed button mushrooms, melted Swiss cheese...",
  image: "/images/mushroom-swiss-burger.JPG",
},
{
  id: 4,
  name: "Margherita Pizza",
  category: "Food",
  price: "$8",
  description: "Classic Italian pizza with tomato sauce, fresh mozzarella cheese, and fresh basil leaves.",
  image: "/images/margherita-pizza.JPG",
},
{
  id: 5,
  name: "Veggie Supreme Pizza",
  category: "Food",
  price: "$6",
  description: "Fresh bell peppers, mushrooms, onions, olives, and melted mozzarella cheese on a crispy crust.",
  image: "/images/veggie-pizza.JPG",
},
{
  id: 6,
  name: "Pepperoni Pizza",
  category: "Food",
  price: "$7",
  description: "Loaded with classic spicy pepperoni slices, rich tomato sauce, and melted mozzarella cheese.",
  image: "/images/pepperoni-pizza.JPG",
},
{
  id: 7,
  name: "Grilled Salmon Filet",
  category: "Food",
  price: "$28",
  description: "Perfectly seasoned grilled salmon filet served with fresh asparagus, roasted vegetables, and lemon wedge.",
  image: "/images/girlled-salmon.JPG",
},
{
  id: 8,
  name: "Premium Ribeye Steak",
  category: "Food",
  price: "$25",
  description: "Flame-grilled juicy beef ribeye steak served with crispy fries, grilled vegetables, and savory sauce.",
  image: "/images/ribeye-steak.JPG",
},
{
  id: 9,
  name: "Grilled Chicken Breast",
  category: "Food",
  price: "$18",
  description: "Tender marinated grilled chicken breast served with creamy mashed potatoes, steamed vegetables, and mushroom sauce.",
  image: "/images/grilled-chinken.JPG",
},
{
  id: 10,
  name: "Mixed Grill Platter",
  category: "Food",
  price: "$30",
  description: "A rich platter of grilled beef kebab, lamb chops, and shish tawook served with rice, grilled vegetables, and herbs.",
  image: "/images/mixed-grill-platter.JPG",
},
{
  id: 11,
  name: "Crispy Chicken ",
  category: "Food",
  price: "$12",
  description: "Golden crispy chicken tenders served with french fries, fresh coleslaw, and signature dipping sauce.",
  image: "/images/crispy-chicken.JPG",
},
{
  id: 12,
  name: "Fried Chicken Platter",
  category: "Food",
  price: "$14",
  description: "Crispy fried chicken pieces served with french fries, coleslaw, garlic dipping sauce, and a dinner roll.",
  image: "/images/fried-chicken-platter.JPG",
},
{
  id: 13,
  name: "Chicken Fettuccine Alfredo",
  category: "Food",
  price: "$15",
  description: "Fettuccine pasta tossed in rich creamy Alfredo sauce, topped with tender grilled chicken slices and parmesan cheese.",
  image: "/images/chicken-alfredo-pasta.JPG",
},
{
  id: 14,
  name: " French Fries",
  category: "Food", 
  price: "$5",
  description: "Basket of hot, golden crispy seasoned french fries.",
  image: "/images/french-fries.JPG",
},



  // --- DRINKS CATEGORY ---
{
  id: 15,
  name: "Virgin Lemon Mint Mojito",
  category: "Drinks",
  price: "$4.50",
  description: "A cool and crisp blend of fresh lemon slices, crushed mint leaves, sparkling soda, and ice.",
  image: "/images/lemon-mint-mojito.jpg"
},
{
  id: 16,
  name: "Wild Berry Smoothie",
  category: "Drinks",
  price: "$7",
  description: "A thick and creamy blend of fresh strawberries, blueberries, and raspberries topped with whole berries.",
  image: "/images/wild-berry-smoothie.jpg"
},
{
  id: 17,
  name: "Fresh Strawberry Smoothie",
  category: "Drinks",
  price: "$5",
  description: "Creamy, chilled strawberry blend topped with fresh mint and crushed ice.",
  image: "/images/strawberry-smoothie.jpg"
},
{
  id: 18,
  name: "Freshly Squeezed Orange Juice",
  category: "Drinks",
  price: "$2",
  description: "100% natural, freshly squeezed orange juice served chilled over ice.",
  image: "/images/fresh-orange-juice.jpg"
},
{
  id: 19,
  name: "Fresh Carrot Juice",
  category: "Drinks",
  price: "$3",
  description: "Pure, wholesome, and refreshing freshly pressed carrot juice.",
  image: "/images/fresh-carrot-juice.PNG"
},

{
  id: 20, 
  name: "Strawberry Banana Smoothie",
  category: "Drinks",
  price: "$5",
  description: "A rich and creamy blend of fresh ripe strawberries and sweet bananas, topped with banana slices.",
  image: "/images/strawberry-banana-smoothie.jpg"
},
{
  id: 21,
  name: "Oreo Shake",
  category: "Drinks",
  price: "$6.50",
  description: "Rich and creamy Oreo milkshake blended with ice cream and topped with crushed Oreo cookies.",
  image: "/images/oreo-shake.jpg"
},
{
  id: 22,
  name: "Lotus Shake",
  category: "Drinks",
  price: "$5.50",
  description: "Indulgent Lotus Biscoff milkshake topped with whipped cream, caramel drizzle, and crushed cookies.",
  image: "/images/lotus-shake.jpg"
},
{
  id: 23,
  name: "Avocado Shake",
  category: "Drinks",
  price: "$6.00",
  description: "Rich and creamy avocado blend topped with fresh kiwi slices, nuts, and a drizzle of honey.",
  image: "/images/avocado-smoothie.jpg"
},
{
  id: 24,
  name: "Cappuccino Art",
  category: "Drinks",
  price: "$4.50",
  description: "Rich espresso topped with smooth, velvety steamed milk foam and delicate latte art.",
  image: "/images/cappuccino-art.jpg"
},
{
  id: 25,
  name: "Espresso Shot",
  category: "Drinks",
  price: "$3",
  description: "A strong, full-bodied single shot of freshly brewed espresso with rich crema.",
  image: "/images/espresso-shot.jpg"
},
{
  id: 26,
  name: "Pepsi ",
  category: "Drinks",
  price: "$2",
  description: "Classic ice-cold Pepsi carbonated soft drink for a bold and refreshing kick.",
  image: "/images/pepsi-can.jpg"
},
{
  id: 27,
  name: "Miranda Orange ",
  category: "Drinks",
  price: "$2",
  description: "Bright and citrusy orange-flavored carbonated soft drink served ice-cold.",
  image: "/images/miranda-can.jpg"
},
{
  id: 28,
  name: "7Up Can",
  category: "Drinks",
  price: "$2",
  description: "Refreshing and crisp lemon-lime flavored carbonated soft drink served chilled.",
  image: "/images/7up-can.jpg"
},
{
  id: 29,
  name: "Mineral Water",
  category: "Drinks",
  price: "$1",
  description: "Pure, refreshing, and chilled glass bottle mineral water.",
  image: "/images/water-bottle.jpg"
},
  // --- DESSERTS CATEGORY ---
  {
    id: 30,
    name: "Traditional Kunafa",
    category: "Desserts",
    price: "$6",
    description: "Crispy spun pastry layered with warm, melted sweet cheese, soaked in fragrant sugar syrup and topped with pistachios.",
    image: "/images/Traditional-Kunafa.png"

  },
  {
    id: 31,
    name: " Nutella Crepe",
    category: "Desserts",
    price: "$6",
    description: "Thin French crepe generously filled with warm Nutella, dusted with powdered sugar and topped with whipped cream.",
    image: "/images/Nutella-Crepe.png"
  },
  {
    id: 32,
    name: "Lotus Crepe",
    category: "Desserts",
    price: "$7",
    description: "Signature thin crepe loaded with creamy Lotus Biscoff spread and crunchy biscuit crumbles.",
    image: "/images/Lotus-Crepe.jpeg"
  },
  {
    id: 33, 
    name: "Warm Brownie with Ice Cream",
    category: "Desserts",
    price: "$6",
    description: "Fudgy chocolate brownie served warm, topped with a scoop of creamy vanilla ice cream and drizzled with chocolate syrup.",
    image: "/images/Brownie-with-Ice-Cream.jpg"
  },
  {
    id: 34,
    name: "Chocolate Chip Cookies",
    category: "Desserts",
    price: "$4",
    description: "Freshly baked, warm and chewy cookies loaded with rich chocolate chips.",
    image: "/images/chocolate-chip-cookies.jpg"
  },
  {
    id: 35,
    name: "Nutella Waffle",
    category: "Desserts",
    price: "$8",
    description: "Freshly baked golden waffle smothered in warm Nutella, topped with fresh banana and strawberry slices.",
    image: "/images/Nutella-Waffle.png"
  },
  {
  id: 36, 
  name: "New York Cheesecake",
  category: "Desserts",
  price: "$8",
  description: "Rich, creamy, and smooth cheesecake on a graham cracker crust, topped with sweet strawberry glaze.",
  image: "/images/New-York-cheesecake.jpg" 
  },
{
  id: 37,
  name: "Red Velvet Cake",
  category: "Desserts",
  price: "$7.50",
  description: "Classic rich red velvet layer cake with smooth, creamy cream cheese frosting.",
  image: "/images/red-velvet-cake.jpg"
},

  // --- HOOKAH CATEGORY ---

{
  id: 38,
  name: "Ajami Hookah (Classic Brass)",
  category: "Hookah",
  price: "$12",
  description: "Authentic luxury Ajami hookah prepared with traditional craftsmanship and rich dark tobacco flavor.",
  image: "/images/ajami.png"
},
{
  id: 39,
  name: "Nakhla Two Apples Hookah",
  category: "Hookah",
  price: "$10",
  description: "The traditional double apple flavor from Nakhla, rich in authentic aromatic taste.",
  image: "/images/nakhla-two-apple.png"
},


{
  id: 40,
  name: "Grape With Mint Hookah",
  category: "Hookah",
  price: "$10",
  description: "A rich and juicy blend of sweet dark grapes perfectly balanced with cool refreshing mint.",
  image: "/images/grape-mint.png"
},

{
  id: 41,
  name: "Lemon With Mint Hookah (Mazaya)",
  category: "Hookah",
  price: "$10",
  description: "Zesty, tart citrus lemons mixed perfectly with invigorating fresh mint for an ultra-refreshing taste.",
  image: "/images/lemon-mint.png"
},
{
  id: 48,
  name: "Love 66 Hookah (I Love Blend)",
  category: "Hookah",
  price: "$11",
  description: "A mesmerizing mix of sweet passionfruit, honeydew melon, tropical berries, and a subtle touch of mint.",
  image: "/images/love-66.png"
},
];

export default menuData;
