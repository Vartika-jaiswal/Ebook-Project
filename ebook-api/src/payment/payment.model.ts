import { model,Schema } from "mongoose";

const newSchema = new Schema ({
	
},{timestamps: true})

const PaymentModel = model("Payment",newSchema);
export default PaymentModel