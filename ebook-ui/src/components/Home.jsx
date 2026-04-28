import { useEffect, useState } from "react"
import axios from "axios"
import Skeleton from "react-loading-skeleton";
import { toast } from "react-toastify";
import discount from "../util/discount";
import useSWR from "swr";
import fetcher from "../util/fetcher";
axios.defaults.baseURL= "http://localhost:8080"
import 'react-loading-skeleton/dist/skeleton.css'
import http from "../util/http";
import { useNavigate } from "react-router-dom";
import { useRazorpay } from "react-razorpay";
import Context from '../util/Context'
import { useContext } from 'react'
const ENV = import.meta.env;

const Home = () => {
  // const[Loading, setLoading] = useState(null);
  const {session} = useContext(Context);
  const {data,error,isLoading} = useSWR('/ebook',fetcher);
  const navigate = useNavigate()
  const { Razorpay } = useRazorpay()

  if(error)
    return "Failed to load resource"

  if(isLoading){
    return (
      <div className="grid grid-cols-4 gap-8 w-10/12 mx-auto py-12">
      {
        Array(12).fill(0).map((item,index)=>(
          <div key={index} >
            <div className="h-[200px]">
               <Skeleton className="h-full"/>
            </div>
              <div className="p-3">
                <Skeleton/>
                <Skeleton/>
              </div>
          </div>
        ))
      }
    </div>
    )
  }

  const buyNow = async (item) =>{
    try{
      const {data} = await http.post('/payment/order',{ebookId:item._id})
      console.log(data)
      console.log("session",session.fullname)
      const options = {
      key: ENV.VITE_RZP_KEY,
      amount: data.amount, // Amount in paise
      currency: "INR",
      name: "Ebook",
      description: item.description,
      order_id: data.id, // Generate order_id on server
      handler: (response) => {
        console.log(response);
        alert("Payment Successful!");
        navigate("/app/ebook")
      },
      prefill: {
        name: session && session.fullname,
        email: session && session.email,
        contact: session && session.mobile,
      },
      theme: {
        color: "#F37254",
      },
      notes:{
        name: session && session.fullname,
        user: session.id,
        ebook: item._id,
        discount: item.discount
      }
    };


    const razorpayInstance = new Razorpay(options);
    razorpayInstance.open();

    razorpayInstance.on('payment.failed', ()=>{
        alert("Payment Failed")
        navigate("/app/ebook")
      })
    }
    catch(err)
    {
      if(err.status === 400)
        return navigate("/login")

      toast.error("Failed to capture payment, please try after sometime")
    }
  }


  return (

    <div className="grid grid-cols-4 gap-8 w-10/12 mx-auto py-12">
      {
        data && data.map((item,index)=>(
          <div key={index} className="border bor der-gray-300">
              <img src={item.thumbnail ? item.thumbnail : "./images/dummy.jpg"} className="w-full"/>
              <div className="p-3">
                <h1 className="text-lg font-medium capitalize mt-4">{item.title}</h1>
                <div className="flex gap-2 items-center">
                  <label className="text-lg font-medium">₹{discount(item.price,item.discount)}</label>
                  <del>₹{item.price}</del> 
                  <label className="text-gray-500">({item.discount}% Off)</label>
                </div>
                <button className="bg-violet-600 p-3 text-white w-full rounded mt-3 font-medium" onClick={()=>buyNow(item)}>Buy Now</button>
              </div>
          </div>
        ))
      }
    </div>
  )
}

export default Home