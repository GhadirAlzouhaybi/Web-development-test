const express = require('express');
const router = express.Router();
const authMiddleware = require("./../Middleware/authMiddleware");
const productsController = require("./../Controller/products");

router.get("/health", authMiddleware, productsController.getHealth);

module.exports = router;