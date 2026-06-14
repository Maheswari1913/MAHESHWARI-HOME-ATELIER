require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const seedProducts = [
  // LIGHTING
  {
    name: "Aurelia Golden Pendant Light",
    description: "Evoke a sense of celestial elegance with the Aurelia Pendant Light. Featuring a hand-spun metallic dome detailed with a gold-leaf inner finish, this light casts a warm, mesmerizing glow. Perfect for dining areas, corridors, or premium master suites.",
    price: 4999,
    originalPrice: 12999,
    discount: 62,
    rating: 4.8,
    reviewCount: 42,
    category: "Lighting",
    imageURL: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80"
    ],
    material: "Solid Brass & Gold Leaf Finish",
    dimensions: "14\" Diameter x 18\" Height (Adjustable cord up to 60\")",
    stock: 15
  },
  {
    name: "Minimalist Marble Table Lamp",
    description: "Crafted from a single block of Italian Carrara marble, this table lamp features a clean cylindrical base paired with a frosted glass orb. It is the epitome of luxurious minimalist lighting, providing soft ambient diffusion.",
    price: 3499,
    originalPrice: 7999,
    discount: 56,
    rating: 4.6,
    reviewCount: 28,
    category: "Lighting",
    imageURL: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=80"
    ],
    material: "Carrara Marble & Frosted Glass",
    dimensions: "6\" Base Diameter x 12\" Total Height",
    stock: 20
  },

  // WALL ART
  {
    name: "Abstract Horizon Canvas Painting",
    description: "A breathtaking hand-painted abstract canvas depicting serene natural gradients. Rich textures of navy blue, soft beige, and metallic gold leaf strokes create a luxury statement piece for any dining room or bedroom wall.",
    price: 2899,
    originalPrice: 5999,
    discount: 52,
    rating: 4.5,
    reviewCount: 31,
    category: "Wall Art",
    imageURL: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&auto=format&fit=crop&q=80"
    ],
    material: "Professional Grade Acrylics on Stretched Canvas",
    dimensions: "36\" Width x 24\" Height x 1.5\" Depth",
    stock: 8
  },
  {
    name: "Geometric Brass Wall Sculpture",
    description: "Enhance your interiors with this stunning geometric wall installation. Made of hand-welded steel rods coated with a rich brass plating, it represents a contemporary intersection of art, geometry, and design.",
    price: 6499,
    originalPrice: 14999,
    discount: 57,
    rating: 4.9,
    reviewCount: 19,
    category: "Wall Art",
    imageURL: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=600&auto=format&fit=crop&q=80"
    ],
    material: "Plated Brass & Welded Iron Wire Frame",
    dimensions: "42\" Width x 28\" Height x 3\" Profile",
    stock: 6
  },

  // FURNITURE
  {
    name: "Bouclé Accent Armchair",
    description: "Indulge in absolute comfort with the premium Bouclé Accent Armchair. Featuring organic, rounded contours and textured cream white bouclé fabric, this chair sits on sleek black powder-coated steel legs. An exquisite piece for living areas or offices.",
    price: 18999,
    originalPrice: 35999,
    discount: 47,
    rating: 4.7,
    reviewCount: 54,
    category: "Furniture",
    imageURL: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1581428982868-e410dd047a90?w=600&auto=format&fit=crop&q=80"
    ],
    material: "Cream White Bouclé Wool Blend, High Density Foam & Iron Base",
    dimensions: "32\" Width x 30\" Depth x 34\" Height",
    stock: 5
  },
  {
    name: "Fluted Oak Coffee Table",
    description: "Anchor your living space with the organic grace of our Fluted Oak Coffee Table. Characterized by detailed vertical wooden slats around a drum-shaped base, this table features a gorgeous premium veneer oak wood top.",
    price: 12499,
    originalPrice: 24999,
    discount: 50,
    rating: 4.8,
    reviewCount: 37,
    category: "Furniture",
    imageURL: "https://images.unsplash.com/photo-1581428982868-e410dd047a90?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1581428982868-e410dd047a90?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&auto=format&fit=crop&q=80"
    ],
    material: "FSC Certified White Oak Veneer & Engineered Wood Core",
    dimensions: "36\" Diameter x 16\" Height",
    stock: 7
  },

  // CUSHIONS
  {
    name: "Velvet Ochre Cushion Set",
    description: "Add a pop of sophisticated color and plush texture to your sofa with our Velvet Ochre Cushion Set. This set of three coordinating covers features ultra-soft heavy velvet fabrics with concealed metallic zippers.",
    price: 1299,
    originalPrice: 2999,
    discount: 57,
    rating: 4.4,
    reviewCount: 63,
    category: "Cushions",
    imageURL: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&auto=format&fit=crop&q=80"
    ],
    material: "100% Cotton Velvet Outer Shell",
    dimensions: "18\" x 18\" (Set of 3 covers)",
    stock: 25
  },
  {
    name: "Embroidered Gold Leaf Cushion",
    description: "An accent cushion cover showcasing handcrafted gold metallic thread leaf embroidery on an organic cream white linen background. A stunning touch of sophistication.",
    price: 799,
    originalPrice: 1499,
    discount: 47,
    rating: 4.5,
    reviewCount: 14,
    category: "Cushions",
    imageURL: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&auto=format&fit=crop&q=80"
    ],
    material: "80% Organic Linen, 20% Cotton Blend, Metallic Gold Thread Embroidery",
    dimensions: "16\" x 16\" (Single cover)",
    stock: 30
  },

  // VASES
  {
    name: "Terracotta Ribbed Urn",
    description: "Bringing Mediterranean charm to your tables, this Terracotta Ribbed Urn is handcrafted by artisans. Its matte, sandy textured finish and subtle fluted details make it a spectacular focal piece when styled with dried botanicals.",
    price: 1899,
    originalPrice: 3999,
    discount: 53,
    rating: 4.6,
    reviewCount: 22,
    category: "Vases",
    imageURL: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&auto=format&fit=crop&q=80"
    ],
    material: "100% Organic Clay & Sandy Textured Finish",
    dimensions: "8\" Diameter x 14\" Height",
    stock: 12
  },
  {
    name: "Contemporary Ceramic Donut Vase",
    description: "Characterized by its circular shape and hollowed center, this donut-shaped ceramic vase represents modern Nordic styling. Coated in a matte beige finish, it acts as a standalone geometric sculpture or flower holder.",
    price: 1199,
    originalPrice: 2499,
    discount: 52,
    rating: 4.7,
    reviewCount: 45,
    category: "Vases",
    imageURL: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&auto=format&fit=crop&q=80"
    ],
    material: "Ceramic with Matte Granular Glaze",
    dimensions: "10\" Width x 10\" Height x 3\" Depth",
    stock: 18
  },

  // RUGS
  {
    name: "Handwoven Woolen Area Rug",
    description: "Lay a warm foundation with this luxurious handwoven area rug. Made of pure New Zealand wool in a thick, textured loops design, this neutral-toned rug offers premium underfoot comfort and sound dampening properties.",
    price: 9999,
    originalPrice: 19999,
    discount: 50,
    rating: 4.8,
    reviewCount: 51,
    category: "Rugs",
    imageURL: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1575414589239-01c385db1f94?w=600&auto=format&fit=crop&q=80"
    ],
    material: "85% New Zealand Wool, 15% Organic Cotton Base",
    dimensions: "5' x 8' Rectangular (approx. 150cm x 240cm)",
    stock: 10
  },
  {
    name: "Vintage Distressed Medallion Rug",
    description: "Bring a touch of timeless warmth to your floors with our Vintage Distressed Medallion Rug. Features a classical Persian medallion motif in a muted palette of warm brown, rust, and gold accents, distressed to mimic a cherished antique.",
    price: 7499,
    originalPrice: 15999,
    discount: 53,
    rating: 4.7,
    reviewCount: 29,
    category: "Rugs",
    imageURL: "https://images.unsplash.com/photo-1575414589239-01c385db1f94?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1575414589239-01c385db1f94?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=600&auto=format&fit=crop&q=80"
    ],
    material: "Melt-spun Ultra-durable Polyester fibers (Stain Resistant)",
    dimensions: "5' x 7.5' Rectangular",
    stock: 12
  }
];

const seedDB = async () => {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/maheswari';
  
  try {
    console.log('Connecting to database for seeding...');
    await mongoose.connect(MONGO_URI);
    console.log('Database connected.');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Existing products cleared.');

    // Seed products
    const createdProducts = await Product.insertMany(seedProducts);
    console.log(`Successfully seeded ${createdProducts.length} premium products.`);

    await mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
