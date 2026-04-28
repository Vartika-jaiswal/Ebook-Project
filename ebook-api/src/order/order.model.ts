import mongoose, { model,Schema } from "mongoose";

const newSchema = new Schema ({
	user:{
        type: mongoose.Types.ObjectId,
        ref:'User',
        required:true
    },
    ebook:{
        type:mongoose.Types.ObjectId,
        ref:'Ebook',
        required:true
    },
    paymentId:{
        type:String,
        required:true
    },
    discount:{
        type:Number,
        default:0
    },
    amount:{
        type:Number,
        default:0
    },
    status:{
        type:String,
        enum:['success','failed']
    }
},{timestamps: true})

const OrderModel = model("Order",newSchema);
export default OrderModel