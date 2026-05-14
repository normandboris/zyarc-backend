import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  customerDetails: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String }
  },
  items: [{
    menuItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
    name: String,
    quantity: Number,
    price: Number
  }],
  totalAmount: { type: Number, required: true },
  status: { type: String, default: 'Pending' }, // Pending, Preparing, Completed
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Order', orderSchema);