const express = require('express')
const productsController=require("./../Controller/products");
const authMiddleware=require("./../Middleware/authMiddleware");
const validateMiddleware=require("./../Middleware/validate.middleware");
const {createSchemaP,updateSchema}=require("./../Model/schemaValidation")
const router = express.Router();


router.get("/products",authMiddleware,productsController.getAllProducts);
router.get("/products/:id",authMiddleware,productsController.getProductByID);
router.post("/products",authMiddleware,validateMiddleware(createSchemaP),productsController.createProduct);
router.put("/products/:id/status",authMiddleware,validateMiddleware(updateSchema),productsController.updateStatusById);
router.get("/health",authMiddleware,productsController.getHealth);

module.exports=router;