const router = require('express').Router();

router.use('/products', require('../Controllers/ProductController'));
router.use('/adminAuth', require('../Controllers/AdminAuthController'));

module.exports = router