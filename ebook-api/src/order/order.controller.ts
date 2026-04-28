import { AuthInterface } from '../middleware/gaurd.middleware';
import { fetchPaymentById } from '../payment/payment.controller';
import Exc from '../util/exc.util';
import { createOrderInterface } from './order.interface';
import OrderModel from  './order.model'
import { Request,Response } from "express";

export const fetchOrder = Exc(async (req: AuthInterface,res: Response) => {
	let orders = []
	let modified = []
	const {role,id} = req.user

	if(role == "user"){
		orders = await OrderModel.find({user:id,status:"success"}).sort({createdAt:-1}).populate("ebook").lean();
		// return res.json(orders);
	}
	else{
		const page = Number(req.query.page) ? Number(req.query.page) : 1
		const limit = Number(req.query.limit) ? Number(req.query.limit) : 6
		const skip = (page-1)*limit

		orders = await OrderModel.find()
		.skip(skip)
		.limit(limit)
	    .populate("ebook")
		.populate("user", "email mobile fullname -_id").lean();
		
        console.log("orders data==>",orders);

	}

	for (let order of orders)
	{
		const paymentId = order.paymentId
		const payment = await fetchPaymentById(paymentId);
		modified.push({
			...order,
			payment:payment
		})
	}
	console.log("modified orders ",modified)
	const total = await OrderModel.countDocuments()
	res.json({
		total,
		data: modified
	});
})

export const createOrder =async (data:createOrderInterface) => {
	try{
		const order = new OrderModel(data); 
		await order.save();
		console.log("order created")
		return order
	}
	catch(err){
		return err
	}
}
