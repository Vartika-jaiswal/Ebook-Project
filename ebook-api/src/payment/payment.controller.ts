import PaymentModel from  './payment.model'
import { Request,Response } from "express";
import Exc from '../util/exc.util';
import Razorpay from 'razorpay';
import EbookModel from '../ebook/ebook.model';
import discount from '../util/discount.util';
import fs from 'fs';
import { NextFunction } from 'express-serve-static-core';
import { createOrder } from '../order/order.controller';

const instance = new Razorpay({
	key_id:process.env.RAZORPAY_KEY_ID,
	key_secret:process.env.RAZORPAY_KEY_SECRET
})

export const fetchPayment = (req: Request,res: Response) => {
	res.send("hello");
}

export const createPayment = Exc(async (req: Request,res: Response)=>{ 
	const {ebookId} = req.body
	const ebook = await EbookModel.findById(ebookId)

	if(!ebook)
		return res.status(400).json({message:"Bad Request"})

   const order = await instance.orders.create({
       amount: Math.round(discount(ebook.price,ebook.discount)*100),
	   currency:'INR',
	   receipt: `EBOOK_RN_${Date.now()}`,
   })
   res.json(order)
})

const paymentSuccess = Exc(async(req:Request,res:Response)=>{
   console.log("success")
   const {notes,id,amount} = req.body.payload.payment.entity
   const order = await createOrder({
	user:notes.user,
	ebook:notes.ebook,
    paymentId:id,
	discount: Number(notes.discount),
	amount: amount/100,
	status:'success'
   })
   console.log("successOrder",order)
   res.json({success:true})
})

const paymentFailed = Exc(async(req:Request,res:Response)=>{
   console.log("failed")
   const {notes,id,amount} = req.body.payload.payment.entity
   const order = await createOrder({
	user:notes.user,
	ebook:notes.ebook,
    paymentId:id,
	discount: Number(notes.discount),
	amount: amount/100,
	status:'failed'
   })
   console.log("successOrder",order)
   res.json({success:true})
})


export const webhook = Exc(async (req: Request,res: Response,next:NextFunction)=>{ 
	fs.writeFileSync('payment.json',JSON.stringify(req.body,null,2))
	const payload = req.body

	if(process.env.NODE_ENV=='dev' && payload.event=='payment.authorized')
		return paymentSuccess(req,res,next)

	if(process.env.NODE_ENV=='prod' && payload.event=='payment.success')
		return paymentSuccess(req,res,next)

	if(payload.event=='payment.failed')
		return paymentFailed(req,res,next)

	res.json({success:true})
})

export const fetchPaymentById = async (paymentId: string) =>{
	try
	{
		const payment = await instance.payments.fetch(paymentId)
		return payment;
	}
	catch(err:any){
		console.log(err.message);
	}
}