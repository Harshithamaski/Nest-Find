const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: 0, index: true },

    houseType: {
      type: String,
      required: true,
      enum: ["1RK", "1BHK", "2BHK", "3BHK", "4BHK+"]
    },

    description: { type: String, required: true },

    // 🔥 NEW TENANT FILTER FIELDS
    furnishing: {
      type: String,
      enum: ["fully", "semi", "unfurnished"]
    },

    parking: {
      car: { type: Boolean, default: false },
      bike: { type: Boolean, default: false }
    },

    petsAllowed: { type: Boolean, default: false },
    wifi: { type: Boolean, default: false },
    powerBackup: { type: Boolean, default: false },

    waterSupply: {
      type: String,
      enum: ["24hrs", "limited"]
    },

    tenantType: {
      type: String,
      enum: ["family", "bachelor", "any"],
      default: "any"
    },

    bathroom: {
      type: String,
      enum: ["attached", "common"]
    },

    balcony: { type: Boolean, default: false },

    // existing fields
    amenities: [{ type: String, trim: true }],
    contactNumber: { type: String, required: true },
    images: [{ type: String }],

    ownerTag: { type: String, default: "owner", index: true },
    status: {
      type: String,
      enum: ["available", "booked"],
      default: "available",
      index: true
    },

    userId: { type: String, default: "" },
    userName: { type: String, default: "" },
    userEmail: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
