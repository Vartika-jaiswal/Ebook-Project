
import moment from 'moment'
import useSWR, { mutate } from "swr"
import fetcher from "../../util/fetcher"
import discount from "../../util/discount"
import Loader from "../shared/loader"
import { toast } from "react-toastify"
import { createElement, useState } from 'react'
import http from '../../util/http'
import { Link } from 'react-router-dom'


const UserEbook = () => {
  const { data:ebook,error:ebookError,isLoading:ebookLoading} = useSWR('/order',fetcher)
  // const [pdf,setPdf] = useState("/pdf/sample.pdf")

 console.log("ebook data",ebook);
  if(ebookLoading)
    return (
      <div className='py-12 flex justify-center'>
         <Loader/>
      </div>
    )

  if(ebookError)
    return (
      <div className='py-12 flex justify-center'>
        <p className='text-rose-600'>{ebookError.message}</p>
      </div>
    )

    const showPdf = async (ebooks) =>{
      try{
         const path = ebooks[ebooks.length-1]
         const {data} = await http.post('/storage/download?type=file',{path},{responseType:"blob"})
         console.log("ebook path url",data,path);
         const url = URL.createObjectURL(data);

        //  for opening pdf file in new tab
         const a = document.createElement("a");
         a.href = url
         a.target = "_blank"
         a.click()
        //  remove a tag after opening pdf
         a.remove()
      }
      catch(err){
          toast.error(err.response ? err.response.data.message : err.message , {position:'top-center'})
      }
    }

return(
     <div className='grid lg:grid-cols-4 gap-8'>
          {
            ebook.length === 0 && 
            <div className='flex flex-col'>
              <label className='text-gray-500 text-lg'>You don`t have any pdf</label>
              <Link to="/" className="mt-3 text-center bg-indigo-600 text-white font-medium py-3 rounded w-full">Buy now</Link>
            </div>
          }
          {
            ebook.data.map((item,index)=>(
               <div key={index} onClick={()=>showPdf(item.ebook.ebook)}>
                  <img src={item.ebook.thumbnail ? item.ebook.thumbnail : '/images/dummy.jpg'} className='rounded-lg' alt="" />
                  <div className='w-full flex jusitfy-between mt-3 mb-2'>
                    <h1 className='capitalize font-medium'>{item.ebook.title}</h1>
                    <button className='bg-gray-100 border rounded px-2 text-xs py-1 capitalize'>{item.ebook.category}</button>
                  </div>

                  <div className='w-full flex gap-3'>
                    <h1 className='capitalize font-medium'>Rs {Math.round(discount(item.amount,item.discount))}</h1>
                    <del>Rs{item.amount}</del>
                    <label className=' text-gray-500'>({item.discount}% discount)</label>
                  </div>
                  <label className='text-xs text-zinc-400 text-left block mt-2'>{moment(item.createdAt).format('MMM DD YYYY, hh:mm A')}</label>
               </div>
            ))
          }
        {/* <div className='col-span-9'>
          <iframe className='w-full h-[600px]' 
          src={pdf} >

          </iframe>
        </div> */}
     </div>





  //  <div className="grid lg:grid-cols-4 gap-8">
  //       {
  //         data && data.map((item, index)=>(
  //           <div key={index}>
  //             <img
  //               src="https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?ixid=2yJhcHBfaWQiOjEyMDd9&fm=jpg&w=300&fit=max"
  //             />
  //             <div className="px-4 pt-2 pb-4 border-l border-r border-b">
  //               <h1 className="text-[17px] font-medium capitalize mt-3 mb-1">{item.title}</h1>
  //               <div className="flex gap-2 items-center">
  //                 <label className="text-lg font-medium">₹{discount(item.price,item.discount)}</label>
  //                 <del>₹{item.price}</del> 
  //                 <label className="text-gray-500">({item.discount}% Off)</label>
  //               </div>
  //               <label className="text-sm text-gray-500">{moment(item.createdAt).format('MMM DD YYYY, hh:mm:ss A')}</label>
  //               <div className="mt-4 space-x-3">
  //                 <button className="bg-green-400 text-white px-2 py-1 rounded" onClick={()=>handleEditForm(item)}>
  //                   <i className="ri-edit-line"></i>
  //                 </button>

  //                 <button className="bg-rose-400 text-white px-2 py-1 rounded" onClick={()=>deleteEbook(item._id)}>
  //                   <i className="ri-delete-bin-line"></i>
  //                 </button>
  //               </div>
  //             </div>
  //           </div>
  //         ))
  //       }
  //     </div>
)
}

export default UserEbook