import express from "express"
const PaymentRouter = express.Router()
import { createPayment, fetchPayment, fetchPaymentById, webhook } from  './payment.controller'
import RazorpayGuard from "../middleware/gaurd.middleware"

PaymentRouter.get('/',fetchPayment)
PaymentRouter.post('/order',createPayment)
PaymentRouter.post('/webhook',RazorpayGuard,webhook )
// PaymentRouter.get('/:id',fetchPaymentById)

export default PaymentRouter