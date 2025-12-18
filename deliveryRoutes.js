import express from "express";
import Delivery from "../models/deliveryModel.js";

const router = express.Router();

// ✅ Add new delivery
router.post("/add", async (req, res) => {
  try {
    const { trackingId, name, address, contactNumber, deliveryPerson, deliveryContact, status } = req.body;

    const newDelivery = new Delivery({
      trackingId,
      name,
      address,
      contactNumber,
      deliveryPerson,
      deliveryContact,
      status,
    });

    await newDelivery.save();
    res.status(201).json({ success: true, message: "Delivery added successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ Track delivery by Tracking ID
router.get("/track/:trackingId", async (req, res) => {
  try {
    const { trackingId } = req.params;
    const delivery = await Delivery.findOne({ trackingId });

    if (!delivery) {
      return res.status(404).json({ success: false, message: "Tracking ID not found" });
    }

    res.status(200).json({ success: true, delivery });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});


// ✅ Update delivery status by Tracking ID
router.put("/update/:trackingId", async (req, res) => {
  try {
    const { trackingId } = req.params;
    const { status } = req.body;

    const updatedDelivery = await Delivery.findOneAndUpdate(
      { trackingId },
      { status },
      { new: true }
    );

    if (!updatedDelivery) {
      return res.status(404).json({ success: false, message: "Tracking ID not found" });
    }

    res.status(200).json({ success: true, message: "Status updated successfully", updatedDelivery });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});
// ✅ Delete a delivery by tracking ID
router.delete("/delete/:trackingId", async (req, res) => {
  try {
    const result = await Delivery.findOneAndDelete({ trackingId: req.params.trackingId });

    if (!result) {
      return res.status(404).json({ success: false, message: "Tracking ID not found" });
    }

    res.status(200).json({ success: true, message: "Delivery deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});
// ✅ Route: Get all deliveries
router.get("/all", async (req, res) => {
  try {
    const deliveries = await Delivery.find();

    if (!deliveries || deliveries.length === 0) {
      return res.status(404).json({ success: false, message: "No deliveries found" });
    }

    res.status(200).json({ success: true, deliveries });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error while fetching deliveries",
      error: err.message
    });
  }
});




export default router;
