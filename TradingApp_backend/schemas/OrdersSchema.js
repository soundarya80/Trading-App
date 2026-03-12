const { Schema } = require("mongoose");

const OrdersSchema = new Schema(
  {
    name: String,
    qty: Number,
    price: Number,
    mode: String,
  },
  { timestamps: true }, // ✅ This adds createdAt & updatedAt
);

module.exports = { OrdersSchema };
