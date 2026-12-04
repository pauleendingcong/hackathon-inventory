// Pauleen Dingcong
// Add item schema

import mongoose from 'mongoose';
const { Schema, model } = mongoose;

const item = new Schema(
  {
    name: String,
    quantity: String,
    expiry: String,
    status: String,
  },
  {
    timestamps: true,
  }
);

const Item = model('Item', item);
export default Item;

 