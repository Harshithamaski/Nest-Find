const express = require("express");
const {
  createProperty,
  deleteProperty,
  getAllProperties,
  getMyListings,
  getPropertyById,
  updateProperty
} = require("../controllers/propertyController");
const upload = require("../middleware/uploadMiddleware");
const { optionalAuth } = require("../middleware/optionalAuth");

const router = express.Router();

router.use(optionalAuth);
router.get("/", getAllProperties);
router.get("/my-listings", getMyListings);
router.get("/:id", getPropertyById);
router.post("/", upload.array("images", 10), createProperty);
router.put("/:id", upload.array("images", 10), updateProperty);
router.delete("/:id", deleteProperty);

module.exports = router;
