const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const upload = require("../middleware/upload");

const validate = require("../middleware/validate");
const { productSchema } = require("../validation/productValidation");

const productsController = require("../controllers/products");

router.post(
  "/",
  auth,
  admin,
  upload.single("image"),
  validate(productSchema),
  productsController.postProduct,
);
router.get("/", productsController.getAllProducts);
router.get("/name/:name", productsController.getProductByName);
router.get("/sale", productsController.sale);
router.get("/:id", productsController.getProductById);
router.put(
  "/:id",
  auth,
  admin,
  upload.single("image"),
  validate(productSchema),
  productsController.putProduct,
);
router.delete("/:id", auth, admin, productsController.deleteProduct);

module.exports = router;
