const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// @desc    Get all products (with search and filtering)
// @route   GET /api/products
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, sort } = req.query;
    
    // Construct query object
    let query = { isDeleted: { $ne: true } };

    // Filter by category
    if (category && category !== 'All' && category !== '') {
      query.category = category;
    }

    // Filter by name / description search
    if (search && search.trim() !== '') {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Build sort option
    let sortOption = { createdAt: -1 }; // default: newest
    if (sort) {
      if (sort === 'priceAsc') sortOption = { price: 1 };
      else if (sort === 'priceDesc') sortOption = { price: -1 };
      else if (sort === 'rating') sortOption = { rating: -1 };
    }

    const products = await Product.find(query).sort(sortOption);
    res.json({ success: true, data: products });
  } catch (error) {
    console.error('Fetch products error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching products' });
  }
});

// @desc    Get product details by ID
// @route   GET /api/products/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isDeleted: { $ne: true } });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    console.error('Fetch product detail error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching product detail' });
  }
});

// @desc    Add a new product
// @route   POST /api/products
// @access  Private/Admin
router.post('/', protect, adminOnly, async (req, res) => {
  const {
    name,
    description,
    price,
    originalPrice,
    discount,
    category,
    imageURL,
    images,
    material,
    dimensions,
    stock
  } = req.body;

  try {
    if (!name || !description || !price || !category || !imageURL) {
      return res.status(400).json({ success: false, message: 'Required fields: name, description, price, category, imageURL' });
    }

    // Process price fields
    const parsedPrice = Number(price);
    const parsedOriginalPrice = originalPrice ? Number(originalPrice) : parsedPrice;
    const computedDiscount = originalPrice ? Math.round(((parsedOriginalPrice - parsedPrice) / parsedOriginalPrice) * 100) : 0;

    const newProduct = new Product({
      name,
      description,
      price: parsedPrice,
      originalPrice: parsedOriginalPrice,
      discount: discount || computedDiscount,
      category,
      imageURL,
      images: images || [imageURL],
      material: material || 'Premium Quality Materials',
      dimensions: dimensions || 'Standard Dimensions',
      stock: stock || 10,
      rating: 4.5, // Seed a default premium rating for realistic presentation
      reviewCount: 12
    });

    const savedProduct = await newProduct.save();
    res.status(201).json({ success: true, message: 'Product added successfully', data: savedProduct });
  } catch (error) {
    console.error('Add product error:', error);
    res.status(500).json({ success: false, message: 'Server error adding product' });
  }
});

// @desc    Update an existing product
// @route   PUT /api/products/:id
// @access  Private/Admin
router.put('/:id', protect, adminOnly, async (req, res) => {
  const {
    name,
    description,
    price,
    originalPrice,
    discount,
    category,
    imageURL,
    images,
    material,
    dimensions,
    stock
  } = req.body;

  try {
    const product = await Product.findById(req.params.id);
    if (!product || product.isDeleted) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    product.name = name !== undefined ? name : product.name;
    product.description = description !== undefined ? description : product.description;
    product.price = price !== undefined ? Number(price) : product.price;
    product.originalPrice = originalPrice !== undefined ? Number(originalPrice) : product.originalPrice;
    product.discount = discount !== undefined ? Number(discount) : product.discount;
    product.category = category !== undefined ? category : product.category;
    product.imageURL = imageURL !== undefined ? imageURL : product.imageURL;
    product.images = images !== undefined ? images : product.images;
    product.material = material !== undefined ? material : product.material;
    product.dimensions = dimensions !== undefined ? dimensions : product.dimensions;
    product.stock = stock !== undefined ? Number(stock) : product.stock;

    // recalculate discount if originalPrice or price changes
    if (originalPrice !== undefined || price !== undefined) {
      const orig = product.originalPrice || product.price;
      product.discount = Math.round(((orig - product.price) / orig) * 100);
    }

    const updatedProduct = await product.save();
    res.json({ success: true, message: 'Product updated successfully', data: updatedProduct });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ success: false, message: 'Server error updating product' });
  }
});

// @desc    Soft delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product || product.isDeleted) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    product.isDeleted = true;
    await product.save();

    res.json({ success: true, message: 'Product soft deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ success: false, message: 'Server error deleting product' });
  }
});

module.exports = router;
