const Property = require("../models/Property");

const toImageUrls = (files = []) => files.map((f) => `/uploads/${f.filename}`);

// ✅ CREATE PROPERTY
const createProperty = async (req, res) => {
  const {
    title,
    location,
    price,
    houseType,
    description,
    amenities,
    contactNumber,
    ownerTag,

    // 🔥 NEW FIELDS
    furnishing,
    carParking,
    bikeParking,
    petsAllowed,
    wifi,
    powerBackup,
    waterSupply,
    tenantType,
    bathroom,
    balcony
  } = req.body;

  const imageUrls = toImageUrls(req.files);

  if (imageUrls.length < 3 || imageUrls.length > 4) {
    return res.status(400).json({
      message: "Please upload 3 to 4 images (first image will be main)."
    });
  }

  const parsedAmenities =
    typeof amenities === "string"
      ? amenities.split(",").map((a) => a.trim()).filter(Boolean)
      : [];

  const property = await Property.create({
    title,
    location,
    price: Number(price),
    houseType,
    description,
    amenities: parsedAmenities,
    contactNumber,
    images: imageUrls,

    // 🔥 SAVE FILTER DATA
    furnishing,
    parking: {
      car: carParking === "true",
      bike: bikeParking === "true"
    },
    petsAllowed: petsAllowed === "true",
    wifi: wifi === "true",
    powerBackup: powerBackup === "true",
    waterSupply,
    tenantType,
    bathroom,
    balcony: balcony === "true",

    ownerTag: ownerTag || req.user?.id || "owner",
    userId: req.user?.id || "",
    userName: req.user?.name || "",
    userEmail: req.user?.email || ""
  });

  res.status(201).json(property);
};

// ✅ GET ALL PROPERTIES (WITH FILTERS)
const getAllProperties = async (req, res) => {
  const {
    location,
    minPrice,
    maxPrice,
    houseType,

    // 🔥 NEW FILTERS
    furnishing,
    wifi,
    petsAllowed,
    tenantType,
    carParking,
    bikeParking,
    balcony
  } = req.query;

  const filter = {};

  if (location) filter.location = { $regex: location, $options: "i" };
  if (houseType) filter.houseType = houseType;

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  // 🔥 NEW FILTER LOGIC
  if (furnishing) filter.furnishing = furnishing;

  if (wifi === "true") filter.wifi = true;

  if (petsAllowed === "true") filter.petsAllowed = true;

  if (tenantType) filter.tenantType = tenantType;

  if (carParking === "true") filter["parking.car"] = true;

  if (bikeParking === "true") filter["parking.bike"] = true;

  if (balcony === "true") filter.balcony = true;

  // show only available
  filter.status = "available";

  if (req.query.ownerTag) filter.ownerTag = req.query.ownerTag;

  const properties = await Property.find(filter).sort({ createdAt: -1 });

  res.json(properties);
};

// ✅ GET SINGLE PROPERTY
const getPropertyById = async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ message: "Property not found" });
  return res.json(property);
};

// ✅ GET MY LISTINGS
const getMyListings = async (req, res) => {
  const ownerTag = req.query.ownerTag || "owner";
  const data = await Property.find({ ownerTag }).sort({ createdAt: -1 });
  res.json(data);
};

// ✅ UPDATE PROPERTY
const updateProperty = async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ message: "Property not found" });

  const {
    title,
    location,
    price,
    houseType,
    description,
    amenities,
    contactNumber,
    status,

    // 🔥 NEW FIELDS
    furnishing,
    carParking,
    bikeParking,
    petsAllowed,
    wifi,
    powerBackup,
    waterSupply,
    tenantType,
    bathroom,
    balcony
  } = req.body;

  property.title = title ?? property.title;
  property.location = location ?? property.location;
  property.price = price ? Number(price) : property.price;
  property.houseType = houseType ?? property.houseType;
  property.description = description ?? property.description;
  property.contactNumber = contactNumber ?? property.contactNumber;

  if (status === "available" || status === "booked") {
    property.status = status;
  }

  if (amenities !== undefined) {
    property.amenities = amenities.split(",").map((a) => a.trim()).filter(Boolean);
  }

  // 🔥 UPDATE NEW FIELDS
  if (furnishing) property.furnishing = furnishing;
  if (waterSupply) property.waterSupply = waterSupply;
  if (tenantType) property.tenantType = tenantType;
  if (bathroom) property.bathroom = bathroom;

  if (carParking !== undefined) property.parking.car = carParking === "true";
  if (bikeParking !== undefined) property.parking.bike = bikeParking === "true";
  if (petsAllowed !== undefined) property.petsAllowed = petsAllowed === "true";
  if (wifi !== undefined) property.wifi = wifi === "true";
  if (powerBackup !== undefined) property.powerBackup = powerBackup === "true";
  if (balcony !== undefined) property.balcony = balcony === "true";

  if (req.files && req.files.length) {
    if (req.files.length < 3 || req.files.length > 4) {
      return res.status(400).json({ message: "Please upload 3 to 4 images." });
    }
    property.images = toImageUrls(req.files);
  }

  await property.save();
  res.json(property);
};

// ✅ DELETE PROPERTY
const deleteProperty = async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ message: "Property not found" });
  await property.deleteOne();
  res.json({ message: "Property deleted" });
};

module.exports = {
  createProperty,
  getAllProperties,
  getPropertyById,
  getMyListings,
  updateProperty,
  deleteProperty
};
