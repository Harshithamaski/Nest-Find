
const Booking = require("../models/Booking");
const Property = require("../models/Property");

const createBooking = async (req, res) => {
  const { name, phone, message } = req.body;
  const property = await Property.findById(req.params.propertyId);
  if (!property) return res.status(404).json({ message: "Property not found" });

  const booking = await Booking.create({
    property: property._id,
    propertyId: property._id,
    name,
    tenantName: name,
    phone,
    phoneNumber: phone,
    message,
    status: "pending",
    userId: req.user?.id || "",
    userName: req.user?.name || "",
    userEmail: req.user?.email || ""
  });

  res.status(201).json({ message: "Request submitted", booking });
};

const getOwnerBookings = async (req, res) => {
  const ownerTag = req.query.ownerTag;
  if (!ownerTag) {
    const allBookings = await Booking.find().populate("property", "title status").sort({ createdAt: -1 });
    return res.json(allBookings);
  }

  const ownedProperties = await Property.find({ ownerTag }).select("_id title status");
  const propertyIds = ownedProperties.map((p) => p._id);
  // Open-mode safe fallback: if no owner-tag match exists, still show requests.
  if (!propertyIds.length) {
    const allBookings = await Booking.find().populate("property", "title status").sort({ createdAt: -1 });
    return res.json(allBookings);
  }

  const bookings = await Booking.find({ property: { $in: propertyIds } })
    .populate("property", "title status")
    .sort({ createdAt: -1 });

  res.json(bookings);
};

const updateBookingStatus = async (req, res) => {
  const { status } = req.body;
  if (!["accepted", "rejected"].includes(status)) {
    return res.status(400).json({ message: "Status must be accepted or rejected." });
  }

  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });

  booking.status = status;
  await booking.save();

  if (status === "accepted") {
    await Property.findByIdAndUpdate(booking.property, { status: "booked" });
  }

  res.json({ message: "Booking status updated", booking });
};

const deleteBooking = async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });
  await booking.deleteOne();
  res.json({ message: "Booking deleted" });
};

module.exports = { createBooking, getOwnerBookings, updateBookingStatus, deleteBooking };