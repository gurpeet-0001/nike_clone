import mongoose from 'mongoose';
const { Schema } = mongoose;
const paymentSchema = new Schema({
  order: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Order', 
    required: true 
  },
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',  
    required: true 
  },
  amount: { 
    type: Number, 
    required: true, 
    min: 0 
  },
  paymentMethod: { 
    type: String, 
    enum: ['credit_card', 'upi',  'cod'], 
    required: true 
  },
  status: { 
    type: String, 
    
  }
  
},{timestamps:true});

const Payment = mongoose.model('Payment', paymentSchema);
export default Payment