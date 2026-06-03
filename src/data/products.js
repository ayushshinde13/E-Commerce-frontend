// Full E-Commerce Catalog - MAISON Store (48 products)

export const COLOR_HEX = {
  "Black": "#1c1917",
  "White": "#fafaf9",
  "Navy": "#1e3a8a",
  "Olive": "#3f6212",
  "Camel": "#c2410c",
  "Burgundy": "#7f1d1d",
  "Grey": "#78716c",
  "Cream": "#f5f5f0"
};

// High-quality fashion Unsplash IDs by category to construct 4 real URLs per product
const photoPools = {
  Tops: [
    "photo-1521572267360-ee0c2909d518",
    "photo-1583743814966-8936f5b7be1a",
    "photo-1618354691373-d851c5c3a990",
    "photo-1596755094514-f87e34085b2c",
    "photo-1602810318383-e386cc2a3ccf",
    "photo-1603252109303-2751441dd157",
    "photo-1503342217505-b0a15ec3261c",
    "photo-1485462537746-965f33f7f6a7",
    "photo-1578587018452-892bacefd3f2",
    "photo-1620799140408-edc6dcb6d633",
    "photo-1589310243389-96a5483213a8",
    "photo-1554568218-0f1715e72254"
  ],
  Bottoms: [
    "photo-1541099649105-f69ad21f3246",
    "photo-1584308666744-24d5c474f2ae",
    "photo-1624378439575-d8705ad7ae80",
    "photo-1594633312681-425c7b97ccd1",
    "photo-1517423568366-8b83523034fd",
    "photo-1509551388413-e18d0ac5d495",
    "photo-1576995853123-5a10305d93c0",
    "photo-1582562124811-c09040d0a901",
    "photo-1604176354204-9268737828e4",
    "photo-1565079888942-8096c426a83c",
    "photo-1551854838-212c50b4c184",
    "photo-1598554747436-c9293d6a588f"
  ],
  Outerwear: [
    "photo-1539571696357-5a69c17a67c6",
    "photo-1544022613-e87ca75a784a",
    "photo-1591047139829-d91aecb6caea",
    "photo-1551028719-00167b16eac5",
    "photo-1548883354-7622d03aca27",
    "photo-1515886657613-9f3515b0c78f",
    "photo-1617137968427-85924c800a22",
    "photo-1601924994987-69e26d50dc26",
    "photo-1548036328-c9fa89d128fa",
    "photo-1525171254930-643fc658b64e",
    "photo-1507679799987-c73779587ccf",
    "photo-1551488831-00ddcb6c6bd3"
  ],
  Accessories: [
    "photo-1584917865442-de89df76afd3",
    "photo-1598532163257-ae3c6b2524d6",
    "photo-1607522370275-f14206abe5d3",
    "photo-1627124118317-f58c7dd9ea78",
    "photo-1524498250077-3a9f0c578bd9",
    "photo-1614252369475-531eba835eb1",
    "photo-1566150905458-1bf1fc113f0d",
    "photo-1590874103328-eac38a683ce7",
    "photo-1553062407-98eeb64c6a62",
    "photo-1618220179428-22790b461013",
    "photo-1508296695146-257a814070b4",
    "photo-1572196284554-cfe1a3966910"
  ],
  Footwear: [
    "photo-1549298916-b41d501d3772",
    "photo-1520639888713-7851133b1ed0",
    "photo-1608256246200-53e635b5b65f",
    "photo-1595950653106-6c9ebd614d3a",
    "photo-1539185441755-769473a23570",
    "photo-1603808033192-082d6919d3e1",
    "photo-1533867617858-e7b97e060509",
    "photo-1600185365483-26d7a4cc7519",
    "photo-1512374382149-233c42b6a836",
    "photo-1491553895911-0055eca6402d",
    "photo-1560343090-f0409e92791a",
    "photo-1508609312553-2b69739b8162"
  ]
};

// Generate 4 images based on the index offset in the pool
function getProductImages(category, productIndex) {
  const pool = photoPools[category];
  const urls = [];
  for (let i = 0; i < 4; i++) {
    const id = pool[(productIndex + i) % pool.length];
    urls.push(`https://images.unsplash.com/${id}?w=600&q=80`);
  }
  return urls;
}

const baseProducts = [
  // TOPS (12 products)
  { id:"t1",  name:"Merino Wool Crew Tee",        brand:"Everlane",    price:58,  originalPrice:58,  discount:0,  rating:4.8, reviewCount:342, tags:["bestseller"], featured:true,  isNew:false, gender:"Unisex", category: "Tops" },
  { id:"t2",  name:"Linen Button-Down Shirt",      brand:"COS",         price:89,  originalPrice:120, discount:26, rating:4.6, reviewCount:218, tags:["sale"],        featured:true,  isNew:false, gender:"Men", category: "Tops" },
  { id:"t3",  name:"Organic Cotton Polo",          brand:"Everlane",    price:65,  originalPrice:65,  discount:0,  rating:4.5, reviewCount:156, tags:["new"],         featured:false, isNew:true,  gender:"Men", category: "Tops" },
  { id:"t4",  name:"Silk Blend Blouse",            brand:"Toteme",      price:185, originalPrice:220, discount:16, rating:4.9, reviewCount:89,  tags:["sale","trending"], featured:true, isNew:false, gender:"Women", category: "Tops" },
  { id:"t5",  name:"French Terry Sweatshirt",      brand:"Reigning Champ", price:145, originalPrice:145, discount:0, rating:4.7, reviewCount:203, tags:["bestseller"], featured:false, isNew:false, gender:"Unisex", category: "Tops" },
  { id:"t6",  name:"Supima Cotton V-Neck",         brand:"COS",         price:55,  originalPrice:55,  discount:0,  rating:4.4, reviewCount:127, tags:["new"],         featured:false, isNew:true,  gender:"Unisex", category: "Tops" },
  { id:"t7",  name:"Waffle Knit Henley",           brand:"Buck Mason",  price:98,  originalPrice:130, discount:25, rating:4.6, reviewCount:178, tags:["sale"],        featured:false, isNew:false, gender:"Men", category: "Tops" },
  { id:"t8",  name:"Ribbed Tank Top",              brand:"Toteme",      price:75,  originalPrice:75,  discount:0,  rating:4.5, reviewCount:95,  tags:["trending"],    featured:false, isNew:true,  gender:"Women", category: "Tops" },
  { id:"t9",  name:"Cashmere Turtleneck",          brand:"Cuyana",      price:225, originalPrice:280, discount:20, rating:4.9, reviewCount:412, tags:["sale","bestseller"], featured:true, isNew:false, gender:"Women", category: "Tops" },
  { id:"t10", name:"Brushed Flannel Shirt",        brand:"Buck Mason",  price:115, originalPrice:115, discount:0,  rating:4.3, reviewCount:67,  tags:["new"],         featured:false, isNew:true,  gender:"Men", category: "Tops" },
  { id:"t11", name:"Modal Relaxed Tee",            brand:"Everlane",    price:45,  originalPrice:60,  discount:25, rating:4.6, reviewCount:289, tags:["sale"],        featured:false, isNew:false, gender:"Unisex", category: "Tops" },
  { id:"t12", name:"Striped Breton Shirt",         brand:"COS",         price:95,  originalPrice:95,  discount:0,  rating:4.7, reviewCount:143, tags:["trending"],    featured:true,  isNew:false, gender:"Unisex", category: "Tops" },

  // BOTTOMS (10 products)
  { id:"b1",  name:"Slim Tapered Chinos",          brand:"COS",         price:110, originalPrice:110, discount:0,  rating:4.7, reviewCount:256, tags:["bestseller"], featured:true,  isNew:false, gender:"Men", category: "Bottoms" },
  { id:"b2",  name:"High-Rise Wide Leg Trousers",  brand:"Toteme",      price:195, originalPrice:240, discount:19, rating:4.8, reviewCount:178, tags:["sale","trending"], featured:true, isNew:false, gender:"Women", category: "Bottoms" },
  { id:"b3",  name:"5-Pocket Selvedge Denim",      brand:"Buck Mason",  price:175, originalPrice:175, discount:0,  rating:4.9, reviewCount:334, tags:["bestseller"], featured:false, isNew:false, gender:"Men", category: "Bottoms" },
  { id:"b4",  name:"Pleated Wool Trousers",        brand:"COS",         price:155, originalPrice:195, discount:21, rating:4.6, reviewCount:112, tags:["sale"],        featured:false, isNew:false, gender:"Men", category: "Bottoms" },
  { id:"b5",  name:"Linen Wide Leg Pants",         brand:"Everlane",    price:88,  originalPrice:88,  discount:0,  rating:4.5, reviewCount:189, tags:["new","trending"], featured:false, isNew:true, gender:"Women", category: "Bottoms" },
  { id:"b6",  name:"Stretch Slim Jeans",           brand:"Everlane",    price:98,  originalPrice:130, discount:25, rating:4.4, reviewCount:223, tags:["sale"],        featured:false, isNew:false, gender:"Unisex", category: "Bottoms" },
  { id:"b7",  name:"Midi Slip Skirt",              brand:"Toteme",      price:165, originalPrice:165, discount:0,  rating:4.7, reviewCount:97,  tags:["new"],         featured:true,  isNew:true,  gender:"Women", category: "Bottoms" },
  { id:"b8",  name:"Cargo Utility Pants",          brand:"Reigning Champ", price:135, originalPrice:135, discount:0, rating:4.5, reviewCount:145, tags:["trending"], featured:false, isNew:false, gender:"Unisex", category: "Bottoms" },
  { id:"b9",  name:"Tailored Shorts",              brand:"COS",         price:85,  originalPrice:115, discount:26, rating:4.3, reviewCount:78,  tags:["sale"],        featured:false, isNew:false, gender:"Men", category: "Bottoms" },
  { id:"b10", name:"Flared Denim Jeans",           brand:"Cuyana",      price:145, originalPrice:145, discount:0,  rating:4.6, reviewCount:201, tags:["bestseller","trending"], featured:false, isNew:false, gender:"Women", category: "Bottoms" },

  // OUTERWEAR (10 products)
  { id:"o1",  name:"Recycled Puffer Jacket",       brand:"Everlane",    price:198, originalPrice:248, discount:20, rating:4.8, reviewCount:445, tags:["sale","bestseller"], featured:true, isNew:false, gender:"Unisex", category: "Outerwear" },
  { id:"o2",  name:"Double-Breasted Wool Coat",    brand:"COS",         price:350, originalPrice:350, discount:0,  rating:4.9, reviewCount:312, tags:["bestseller"], featured:true,  isNew:false, gender:"Women", category: "Outerwear" },
  { id:"o3",  name:"Waxed Canvas Barn Jacket",     brand:"Buck Mason",  price:265, originalPrice:325, discount:18, rating:4.7, reviewCount:189, tags:["sale"],        featured:false, isNew:false, gender:"Men", category: "Outerwear" },
  { id:"o4",  name:"Merino Fleece Jacket",         brand:"Reigning Champ", price:220, originalPrice:220, discount:0, rating:4.8, reviewCount:267, tags:["new","trending"], featured:true, isNew:true, gender:"Unisex", category: "Outerwear" },
  { id:"o5",  name:"Trench Coat",                  brand:"Toteme",      price:425, originalPrice:525, discount:19, rating:4.9, reviewCount:523, tags:["sale","bestseller"], featured:true, isNew:false, gender:"Women", category: "Outerwear" },
  { id:"o6",  name:"Overshirt Jacket",             brand:"COS",         price:175, originalPrice:175, discount:0,  rating:4.5, reviewCount:134, tags:["new"],         featured:false, isNew:true,  gender:"Men", category: "Outerwear" },
  { id:"o7",  name:"Shearling Aviator Jacket",     brand:"Cuyana",      price:595, originalPrice:695, discount:14, rating:4.8, reviewCount:88,  tags:["sale","limited"], featured:false, isNew:false, gender:"Women", category: "Outerwear" },
  { id:"o8",  name:"Softshell Packable Anorak",    brand:"Everlane",    price:148, originalPrice:148, discount:0,  rating:4.6, reviewCount:176, tags:["trending"],    featured:false, isNew:false, gender:"Unisex", category: "Outerwear" },
  { id:"o9",  name:"Camel Hair Overcoat",          brand:"COS",         price:480, originalPrice:580, discount:17, rating:4.9, reviewCount:234, tags:["sale"],        featured:false, isNew:false, gender:"Men", category: "Outerwear" },
  { id:"o10", name:"Bomber Jacket",                brand:"Reigning Champ", price:298, originalPrice:298, discount:0, rating:4.7, reviewCount:198, tags:["new","bestseller"], featured:true, isNew:true, gender:"Unisex", category: "Outerwear" },

  // ACCESSORIES (8 products)
  { id:"a1",  name:"Structured Leather Tote",      brand:"Cuyana",      price:295, originalPrice:295, discount:0,  rating:4.9, reviewCount:678, tags:["bestseller"], featured:true,  isNew:false, gender:"Women", category: "Accessories" },
  { id:"a2",  name:"Merino Ribbed Beanie",         brand:"Reigning Champ", price:55, originalPrice:70, discount:21, rating:4.7, reviewCount:245, tags:["sale"],     featured:false, isNew:false, gender:"Unisex", category: "Accessories" },
  { id:"a3",  name:"Canvas Crossbody Bag",         brand:"Everlane",    price:65,  originalPrice:65,  discount:0,  rating:4.5, reviewCount:312, tags:["new"],         featured:false, isNew:true,  gender:"Unisex", category: "Accessories" },
  { id:"a4",  name:"Italian Leather Belt",         brand:"Cuyana",      price:95,  originalPrice:120, discount:21, rating:4.8, reviewCount:156, tags:["sale"],        featured:false, isNew:false, gender:"Unisex", category: "Accessories" },
  { id:"a5",  name:"Wool Scarf",                   brand:"COS",         price:75,  originalPrice:75,  discount:0,  rating:4.6, reviewCount:189, tags:["trending"],    featured:false, isNew:false, gender:"Unisex", category: "Accessories" },
  { id:"a6",  name:"Structured Mini Bag",          brand:"Toteme",      price:245, originalPrice:310, discount:21, rating:4.7, reviewCount:134, tags:["sale","trending"], featured:true, isNew:false, gender:"Women", category: "Accessories" },
  { id:"a7",  name:"Leather Card Wallet",          brand:"Cuyana",      price:85,  originalPrice:85,  discount:0,  rating:4.8, reviewCount:423, tags:["bestseller"], featured:false, isNew:false, gender:"Unisex", category: "Accessories" },
  { id:"a8",  name:"Silk Neck Scarf",              brand:"Toteme",      price:95,  originalPrice:95,  discount:0,  rating:4.5, reviewCount:98,  tags:["new","limited"], featured:false, isNew:true, gender:"Women", category: "Accessories" },

  // FOOTWEAR (8 products)
  { id:"f1",  name:"Leather Chelsea Boots",        brand:"Cuyana",      price:298, originalPrice:298, discount:0,  rating:4.9, reviewCount:567, tags:["bestseller"], featured:true,  isNew:false, gender:"Women", category: "Footwear" },
  { id:"f2",  name:"Low-Top Canvas Sneakers",      brand:"Everlane",    price:98,  originalPrice:125, discount:22, rating:4.6, reviewCount:389, tags:["sale"],        featured:false, isNew:false, gender:"Unisex", category: "Footwear" },
  { id:"f3",  name:"Suede Loafers",                brand:"COS",         price:195, originalPrice:195, discount:0,  rating:4.7, reviewCount:234, tags:["trending"],    featured:true,  isNew:false, gender:"Men", category: "Footwear" },
  { id:"f4",  name:"Derby Leather Shoes",          brand:"COS",         price:225, originalPrice:275, discount:18, rating:4.8, reviewCount:178, tags:["sale"],        featured:false, isNew:false, gender:"Men", category: "Footwear" },
  { id:"f5",  name:"Minimalist Running Shoe",      brand:"Everlane",    price:135, originalPrice:135, discount:0,  rating:4.5, reviewCount:312, tags:["new","trending"], featured:false, isNew:true, gender:"Unisex", category: "Footwear" },
  { id:"f6",  name:"Block Heel Mule",              brand:"Toteme",      price:285, originalPrice:345, discount:17, rating:4.7, reviewCount:145, tags:["sale"],        featured:true,  isNew:false, gender:"Women", category: "Footwear" },
  { id:"f7",  name:"High-Top Leather Sneakers",    brand:"Reigning Champ", price:175, originalPrice:175, discount:0, rating:4.6, reviewCount:223, tags:["new","bestseller"], featured:false, isNew:true, gender:"Unisex", category: "Footwear" },
  { id:"f8",  name:"Shearling Slipper",            brand:"Cuyana",      price:125, originalPrice:155, discount:19, rating:4.8, reviewCount:312, tags:["sale","trending"], featured:false, isNew:false, gender:"Unisex", category: "Footwear" }
];

export const products = baseProducts.map((p, idx) => {
  // Determine standard properties based on product index/category
  const sizes = p.category === "Footwear" 
    ? ["7", "8", "9", "10", "11", "12"] 
    : ["XS", "S", "M", "L", "XL"];
  
  const possibleColors = ["Black", "White", "Navy", "Olive", "Camel", "Burgundy", "Grey", "Cream"];
  // Choose 2-4 colors based on product index
  const numColors = 2 + (idx % 3); // 2, 3, or 4 colors
  const colors = [];
  for(let c = 0; c < numColors; c++) {
    const colName = possibleColors[(idx + c * 2) % possibleColors.length];
    if (!colors.includes(colName)) {
      colors.push(colName);
    }
  }
  
  const inStock = p.id !== "o7"; // Aviator jacket out of stock for testing
  const stockCount = inStock ? 5 + (idx % 20) : 0; // 5 to 24 in stock
  
  return {
    ...p,
    images: getProductImages(p.category, idx),
    sizes,
    colors,
    colorHex: COLOR_HEX,
    inStock,
    stockCount,
    material: p.category === "Footwear" ? "100% Full-Grain Italian Leather" : (p.category === "Outerwear" ? "80% Virgin Wool, 20% Nylon Cashmere Blend" : "100% Long-Staple Organic Cotton"),
    care: p.category === "Footwear" ? "Clean with professional leather polish only. Keep dry." : "Dry clean highly recommended. Alternately, cold wash wool-cycle and dry flat.",
    description: `The ${p.name} from ${p.brand} represents minimalist, intentional design. Built with premium materials for longevity and unmatched comfort, it easily forms the foundation of a modern uniform. Tailored with care to ensure the perfect fit season after season.`
  };
});
