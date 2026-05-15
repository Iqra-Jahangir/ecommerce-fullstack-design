const router = require('express').Router();
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/auth');

// PUBLIC — anyone can read
router.get('/',     async (req, res) => res.json(await Product.find()));
router.get('/:id',  async (req, res) => {
  try { res.json(await Product.findById(req.params.id)); }
  catch { res.status(404).json({ message: 'Product not found' }); }
});

// ADMIN ONLY — create, update, delete
router.post('/',        protect, adminOnly, async (req, res) => res.json(await Product.create(req.body)));
router.put('/:id',      protect, adminOnly, async (req, res) => res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })));
router.delete('/:id',   protect, adminOnly, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted' });
});

module.exports = router;