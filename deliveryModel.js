import mongoose from "mongoose";

const deliverySchema = new mongoose.Schema({
  trackingId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  address: { type: String, required: true },
  contactNumber: { type: String, required: true },
  deliveryPerson: { type: String, required: true },
  deliveryContact: { type: String, required: true },
  status: { 
    type: String, 
    enum: ["Pending", "In Transit", "Delivered"], 
    default: "Pending" 
  },
}, { timestamps: true });

export default mongoose.model("Delivery", deliverySchema);
