const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    property: { type: mongoose.Schema.Types.ObjectId, ref: "Property", required: true },
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: "Property", required: true },
    name: { type: String, required: true, trim: true },
    tenantName: { type: String, default: "", trim: true },
    phone: { type: String, required: true, trim: true },
    phoneNumber: { type: String, default: "", trim: true },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending", index: true },
    userId: { type: String, default: "" },
    userName: { type: String, default: "" },
    userEmail: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
