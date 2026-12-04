const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Order = require('../models/Order');
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Get all products (Public)
// @route   GET /api/products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get single product by ID (Public)
// @route   GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Invalid Product ID' });
  }
});

// @desc    Create a product / digital item / service
// @route   POST /api/products
router.post('/', protect, admin, async (req, res) => {
  const { title, productType, brand, price, originalPrice, countInStock, category, description, image, downloadUrl, fileType, deliveryDays, revisions } = req.body;

  try {
    // একই নামের প্রোডাক্ট আগে থেকেই ডাটাবেসে আছে কি না চেক করা হচ্ছে
    const alreadyExists = await Product.findOne({ 
      title: { $regex: new RegExp(`^${title.trim()}$`, 'i') },
      productType: productType || 'Physical'
    });

    if (alreadyExists) {
      return res.status(400).json({ message: `"${title}" ইতিমধ্যে ডাটাবেসে সেভ করা আছে! ডুপ্লিকেট সেভ হবে না।` });
    }

    const product = new Product({
      title: title.trim(),
      productType: productType || 'Physical',
      brand: brand || 'Official',
      price,
      originalPrice: originalPrice || 0,
      countInStock: countInStock || 10,
      category,
      description,
      image,
      downloadUrl: downloadUrl || '',
      fileType: fileType || '',
      deliveryDays: deliveryDays || '',
      revisions: revisions || ''
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update a product / digital item / service
// @route   PUT /api/products/:id
router.put('/:id', protect, admin, async (req, res) => {
  const { 
    title, productType, brand, price, originalPrice, 
    countInStock, category, description, image, downloadUrl, fileType 
  } = req.body;

  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      product.title = title || product.title;
      product.productType = productType || product.productType;
      product.brand = brand || product.brand;
      product.price = price !== undefined ? price : product.price;
      product.originalPrice = originalPrice !== undefined ? originalPrice : product.originalPrice;
      product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;
      product.category = category || product.category;
      product.description = description || product.description;
      product.image = image || product.image;
      product.downloadUrl = downloadUrl !== undefined ? downloadUrl : product.downloadUrl;
      product.fileType = fileType !== undefined ? fileType : product.fileType;
      

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// @desc    Delete a product (Admin Only)
// @route   DELETE /api/products/:id
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      await product.deleteOne();
      res.json({ message: 'Product removed successfully' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create a product review (Verified Buyers Only)
// @route   POST /api/products/:id/reviews
router.post('/:id/reviews', protect, async (req, res) => {
  const { rating, comment } = req.body;
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    
    // কাস্টমারের অর্ডারটি Delivered হয়েছে কি না চেক করা হচ্ছে
    const hasCompletedOrder = await Order.findOne({
      user: req.user._id,
      status: 'Delivered',
      'orderItems.product': req.params.id
    });

    if (!hasCompletedOrder && !req.user.isAdmin) {
      return res.status(403).json({ message: 'You can review this product once your order is Delivered!' });
    }

    const hasPurchased = await Order.findOne({
      user: req.user._id,
      'orderItems.product': req.params.id,
    });
    if (!hasPurchased) {
      return res.status(403).json({ message: 'Only verified buyers can leave a review.' });
    }

    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );
    if (alreadyReviewed) {
      return res.status(400).json({ message: 'You have already reviewed this product.' });
    }

    const review = {
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id,
    };

    product.reviews.push(review);
    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

    await product.save();
    res.status(201).json({ message: 'Review added successfully!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



// @desc    Bulk update ONLY selected products
// @route   PUT /api/products/bulk/update-selected
router.put('/bulk/update-selected', protect, admin, async (req, res) => {
  const { productIds, productType, brand, addStock, discountPercent } = req.body;
  
  if (!productIds || productIds.length === 0) {
    return res.status(400).json({ message: 'Please select at least one product!' });
  }

  try {
    const products = await Product.find({ _id: { $in: productIds } });
    for (let p of products) {
      if (productType) p.productType = productType;
      if (brand) p.brand = brand;
      if (addStock) p.countInStock = (p.countInStock || 0) + Number(addStock);
      if (discountPercent) {
        if (!p.originalPrice || p.originalPrice < p.price) p.originalPrice = p.price;
        p.price = Number((p.originalPrice * (1 - Number(discountPercent) / 100)).toFixed(2));
      }
      await p.save();
    }
    res.json({ message: `Successfully updated ${products.length} selected products!` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create a review (Only verified buyers who purchased this product)
// @route   POST /api/products/:id/reviews
router.post('/:id/reviews', protect, async (req, res) => {
  const { rating, comment } = req.body;
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    // কাস্টমার আসলেই প্রোডাক্টটি কিনেছে কি না চেক করা হচ্ছে
    const hasPurchased = await Order.findOne({
      user: req.user._id,
      isPaid: true,
      'orderItems.product': req.params.id
    });

    if (!hasPurchased && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Only verified buyers who purchased this product can leave a review!' });
    }

    const alreadyReviewed = product.reviews.find(r => r.user.toString() === req.user._id.toString());
    if (alreadyReviewed) {
      return res.status(400).json({ message: 'You have already reviewed this product.' });
    }

    product.reviews.push({
      user: req.user._id,
      name: req.user.name,
      rating: Number(rating),
      comment
    });

    product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;
    await product.save();
    res.status(201).json({ message: 'Review added successfully!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete any inappropriate review (Admin Only)
// @route   DELETE /api/products/:id/reviews/:reviewId
router.delete('/:id/reviews/:reviewId', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    product.reviews = product.reviews.filter(r => r._id.toString() !== req.params.reviewId);
    product.rating = product.reviews.length > 0
      ? product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length
      : 5.0;

    await product.save();
    res.json({ message: 'Review removed successfully!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// অ্যাডমিন বা ওনার কর্তৃক যেকোনো প্রোডাক্ট রিভিউ ডিলিট করা ও গড় রেটিং পুনর্গণনা
router.delete("/:id/reviews/:reviewId", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    // নির্দিষ্ট রিভিউটি ফিল্টার করে বাদ দেওয়া হচ্ছে
    product.reviews = product.reviews.filter(
      (r) => String(r._id) !== String(req.params.reviewId)
    );

    // অবশিষ্ট রিভিউ অনুযায়ী নতুন গড় রেটিং ও সংখ্যা আপডেট
    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.length > 0
        ? product.reviews.reduce((acc, item) => item.rating + acc, 0) /
          product.reviews.length
        : 5;

    await product.save();
    res.json({ message: "Review deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;
