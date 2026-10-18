import connectDB from "@/lib/db";

import Products from "@/models/Product";

export async function GET() {
  try {
    await connectDB();
    const productCount = await Products.countDocuments();

    return Response.json({
      message: "Seed endpoint is ready. Send a POST request to add seed products.",
      productCount,
    });
  } catch (error) {
    console.error("GET /api/seed error:", error);
    return Response.json({ error: "Failed to read product count." }, { status: 500 });
  }
}

export async function POST() {
  try {
    await connectDB();

    const seedProducts = [
        {
    title: "Speakers",
    description: "High-quality speakers for an immersive sound experience.",
    price: 199.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Smartphone",
    description: "Latest model smartphone with advanced features.",
    price: 999.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Running Shoes",
    description: "Comfortable and durable running shoes for all terrains.",
    price: 79.99,
    category: "Footwear",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Backpack",
    description: "Stylish and spacious backpack for everyday use.",
    price: 49.99,
    category: "Accessories",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Laptop",
    description: "Powerful laptop for work, study, and entertainment.",
    price: 1299.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Wireless Headphones",
    description: "Wireless headphones with clear audio and deep bass.",
    price: 149.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Smartwatch",
    description: "Smartwatch with fitness tracking and smart notifications.",
    price: 249.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Gaming Mouse",
    description: "Responsive gaming mouse with adjustable DPI settings.",
    price: 59.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Mechanical Keyboard",
    description: "Mechanical keyboard designed for gaming and productivity.",
    price: 89.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Tablet",
    description: "Portable tablet for reading, streaming, and productivity.",
    price: 449.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Digital Camera",
    description: "Digital camera for capturing detailed photos and videos.",
    price: 699.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Bluetooth Earbuds",
    description: "Compact wireless earbuds with a convenient charging case.",
    price: 69.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Power Bank",
    description: "Portable power bank for charging devices on the go.",
    price: 39.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Smart TV",
    description: "Smart television with streaming apps and crisp visuals.",
    price: 899.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Gaming Controller",
    description: "Ergonomic controller for a comfortable gaming experience.",
    price: 64.99,
    category: "Electronics",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Coffee Maker",
    description: "Easy-to-use coffee maker for your morning routine.",
    price: 79.99,
    category: "Home & Kitchen",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Air Fryer",
    description: "Modern air fryer for preparing crispy meals with less oil.",
    price: 119.99,
    category: "Home & Kitchen",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Blender",
    description: "Powerful blender for smoothies, shakes, and sauces.",
    price: 54.99,
    category: "Home & Kitchen",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Electric Kettle",
    description: "Fast-heating electric kettle for tea and coffee.",
    price: 34.99,
    category: "Home & Kitchen",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Desk Lamp",
    description: "Adjustable LED desk lamp for reading and studying.",
    price: 29.99,
    category: "Home & Kitchen",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Office Chair",
    description: "Ergonomic office chair designed for daily comfort.",
    price: 229.99,
    category: "Furniture",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Study Desk",
    description: "Minimalist desk for home offices and study spaces.",
    price: 179.99,
    category: "Furniture",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Bookshelf",
    description: "Spacious bookshelf for organizing books and decor.",
    price: 139.99,
    category: "Furniture",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Cotton T-Shirt",
    description: "Soft cotton T-shirt suitable for everyday wear.",
    price: 19.99,
    category: "Clothing",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Denim Jeans",
    description: "Classic denim jeans with a comfortable fit.",
    price: 44.99,
    category: "Clothing",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Hoodie",
    description: "Warm casual hoodie with a relaxed fit.",
    price: 39.99,
    category: "Clothing",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Winter Jacket",
    description: "Insulated jacket designed for cold-weather comfort.",
    price: 119.99,
    category: "Clothing",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Formal Shirt",
    description: "Smart formal shirt for office wear and special occasions.",
    price: 34.99,
    category: "Clothing",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Running Watch",
    description: "Sports watch with workout tracking and a durable design.",
    price: 109.99,
    category: "Accessories",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Sunglasses",
    description: "Stylish sunglasses with UV-protective lenses.",
    price: 54.99,
    category: "Accessories",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Leather Wallet",
    description: "Compact wallet with multiple card and cash compartments.",
    price: 29.99,
    category: "Accessories",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Travel Suitcase",
    description: "Durable suitcase with smooth wheels for easy travel.",
    price: 159.99,
    category: "Accessories",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Baseball Cap",
    description: "Lightweight adjustable cap for casual everyday styling.",
    price: 17.99,
    category: "Accessories",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Basketball",
    description: "Durable basketball suitable for indoor and outdoor play.",
    price: 29.99,
    category: "Sports",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Yoga Mat",
    description: "Non-slip exercise mat for yoga, stretching, and workouts.",
    price: 24.99,
    category: "Sports",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Dumbbell Set",
    description: "Versatile dumbbell set for strength training at home.",
    price: 89.99,
    category: "Sports",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Novel Collection",
    description: "A collection of engaging novels for reading enthusiasts.",
    price: 39.99,
    category: "Books",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Skincare Kit",
    description: "Daily skincare essentials for a simple self-care routine.",
    price: 49.99,
    category: "Beauty",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Perfume",
    description: "Elegant fragrance suitable for everyday use and occasions.",
    price: 74.99,
    category: "Beauty",
    image: "https://picsum.photos/500/300",
  },
  {
    title: "Indoor Plant",
    description: "Decorative indoor plant to brighten your living space.",
    price: 22.99,
    category: "Home & Garden",
    image: "https://picsum.photos/500/300",
  },
    ];

    const categories = [
      {
        name: "Electronics",
        items: [
          { name: "Bluetooth Speaker", description: "Portable audio with clear sound.", price: 59.99 },
          { name: "Wireless Keyboard", description: "Responsive keys for work and study.", price: 69.99 },
          { name: "USB-C Hub", description: "Extra connectivity for modern devices.", price: 39.99 },
          { name: "Portable Monitor", description: "A second screen for work on the go.", price: 189.99 },
          { name: "Noise-Canceling Headphones", description: "Immersive listening for travel and focus.", price: 149.99 },
        ],
      },
      {
        name: "Home & Kitchen",
        items: [
          { name: "Espresso Machine", description: "Cafe-style coffee for your kitchen.", price: 219.99 },
          { name: "Cookware Set", description: "Everyday essentials for home cooking.", price: 129.99 },
          { name: "Air Purifier", description: "Cleaner air for your living space.", price: 159.99 },
          { name: "LED Desk Lamp", description: "Adjustable lighting for work and reading.", price: 34.99 },
          { name: "Travel Mug", description: "Insulated drinkware for busy mornings.", price: 24.99 },
        ],
      },
      {
        name: "Clothing",
        items: [
          { name: "Cotton T-Shirt", description: "A soft layer for everyday outfits.", price: 24.99 },
          { name: "Denim Jacket", description: "A versatile layer with a classic fit.", price: 79.99 },
          { name: "Knit Sweater", description: "A comfortable knit for cooler days.", price: 64.99 },
          { name: "Linen Shirt", description: "A breathable shirt for warm weather.", price: 49.99 },
          { name: "Jogger Pants", description: "Relaxed pants for casual comfort.", price: 44.99 },
        ],
      },
      {
        name: "Footwear",
        items: [
          { name: "Running Shoes", description: "Cushioned shoes for daily training.", price: 89.99 },
          { name: "Leather Sneakers", description: "Clean everyday sneakers with a durable finish.", price: 99.99 },
          { name: "Hiking Boots", description: "Supportive footwear for outdoor trails.", price: 139.99 },
          { name: "Canvas Slip-Ons", description: "Easy-on shoes for casual days.", price: 39.99 },
          { name: "Trail Sandals", description: "Open footwear for warm-weather adventures.", price: 54.99 },
        ],
      },
      {
        name: "Accessories",
        items: [
          { name: "Leather Wallet", description: "A slim place for cards and cash.", price: 34.99 },
          { name: "Crossbody Bag", description: "Hands-free storage for daily essentials.", price: 59.99 },
          { name: "Polarized Sunglasses", description: "UV-protective lenses for bright days.", price: 49.99 },
          { name: "Travel Backpack", description: "Organized storage for commutes and trips.", price: 79.99 },
          { name: "Woven Belt", description: "A flexible finishing touch for everyday wear.", price: 29.99 },
        ],
      },
      {
        name: "Sports",
        items: [
          { name: "Yoga Mat", description: "A grippy surface for stretching and practice.", price: 34.99 },
          { name: "Adjustable Dumbbells", description: "Space-saving weights for home workouts.", price: 199.99 },
          { name: "Training Gloves", description: "Comfortable grip for strength sessions.", price: 24.99 },
          { name: "Resistance Bands", description: "Versatile bands for strength and mobility.", price: 19.99 },
          { name: "Water Bottle", description: "Reusable hydration for active days.", price: 22.99 },
        ],
      },
      {
        name: "Books",
        items: [
          { name: "Mystery Novel", description: "A suspenseful story for your next read.", price: 16.99 },
          { name: "Everyday Cookbook", description: "Approachable recipes for home cooks.", price: 29.99 },
          { name: "Science Fiction Collection", description: "Imaginative stories across new worlds.", price: 34.99 },
          { name: "Travel Guide", description: "Ideas and practical tips for your next trip.", price: 21.99 },
          { name: "Personal Finance Workbook", description: "Guided exercises for building money habits.", price: 18.99 },
        ],
      },
      {
        name: "Beauty",
        items: [
          { name: "Hydrating Face Serum", description: "A lightweight step in a daily skincare routine.", price: 32.99 },
          { name: "Daily Moisturizer", description: "Comfortable moisture for everyday care.", price: 26.99 },
          { name: "Citrus Fragrance", description: "A fresh scent for day or evening.", price: 69.99 },
          { name: "Hair Repair Mask", description: "A conditioning treatment for dry hair.", price: 24.99 },
          { name: "Gentle Cleanser", description: "A mild cleanser for a simple routine.", price: 19.99 },
        ],
      },
      {
        name: "Home & Garden",
        items: [
          { name: "Ceramic Planter", description: "A clean-lined home for indoor plants.", price: 27.99 },
          { name: "Herb Garden Kit", description: "A starter set for growing herbs at home.", price: 39.99 },
          { name: "Outdoor Lantern", description: "Warm light for patios and campsites.", price: 44.99 },
          { name: "Woven Throw Blanket", description: "A soft accent for sofas and beds.", price: 54.99 },
          { name: "Storage Basket", description: "A practical way to organize small spaces.", price: 31.99 },
        ],
      },
      {
        name: "Toys & Games",
        items: [
          { name: "Wooden Building Blocks", description: "Open-ended pieces for creative play.", price: 29.99 },
          { name: "Strategy Board Game", description: "A tabletop challenge for game night.", price: 39.99 },
          { name: "Plush Bear", description: "A soft companion for play and display.", price: 22.99 },
          { name: "Art Starter Set", description: "Creative supplies for drawing and coloring.", price: 34.99 },
          { name: "Remote-Control Car", description: "A speedy vehicle for indoor and outdoor fun.", price: 49.99 },
        ],
      },
    ];
    const variants = [
      "Classic",
      "Compact",
      "Premium",
      "Portable",
      "Eco-Friendly",
      "Smart",
      "Lightweight",
      "Deluxe",
      "Everyday",
      "Studio",
    ];
    const additionalProducts = categories.flatMap((category, categoryIndex) =>
      category.items.flatMap((item, itemIndex) =>
        variants.map((variant, variantIndex) => ({
          title: `${variant} ${item.name}`,
          description: `${variant} edition of ${item.name.toLowerCase()}. ${item.description}`,
          price: Number(
            (
              item.price *
              (0.8 + ((categoryIndex * 13 + itemIndex * 7 + variantIndex * 11) % 41) / 100)
            ).toFixed(2),
          ),
          category: category.name,
          image: `https://picsum.photos/seed/catalog-${categoryIndex}-${itemIndex}-${variantIndex}/500/500`,
        })),
      ),
    );
    const candidates = [...seedProducts, ...additionalProducts];
    const existingProducts = await Products.find({
      title: { $in: candidates.map((product) => product.title) },
    })
      .select("title")
      .lean();
    const existingTitles = new Set(existingProducts.map((product) => product.title));
    const productsToAdd = candidates.filter((product) => !existingTitles.has(product.title));
    const insertedProducts = productsToAdd.length
      ? await Products.insertMany(productsToAdd)
      : [];
    const allProducts = await Products.find({}).select("_id").lean();
    const imageUpdates = await Products.bulkWrite(
      allProducts.map((product) => ({
        updateOne: {
          filter: { _id: product._id },
          update: {
            $set: {
              image: `https://picsum.photos/seed/product-${product._id}/500/500`,
            },
          },
        },
      })),
    );

    return Response.json({
      message: `Added ${insertedProducts.length} products.`,
      added: insertedProducts.length,
      imagesUpdated: imageUpdates.modifiedCount,
      requestedAdditional: additionalProducts.length,
      skippedExisting: candidates.length - insertedProducts.length,
    });
  } catch (error) {
    console.error("POST /api/seed error:", error);
    return Response.json({ error: "Failed to add seed products." }, { status: 500 });
  }
}