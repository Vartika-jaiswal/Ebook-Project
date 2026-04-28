
import { useState } from "react"
import moment from 'moment'
import http from '../../util/http'
import fetcher from '../../util/fetcher'
import useSWR, { mutate } from "swr"
import discount from "../../util/discount"
import { toast } from "react-toastify"

const Ebook = () => {
  const [ebookId, setEbookId] = useState(null)
  const {data: ebook, error: ebookErr, isLoading: ebookLoading} = useSWR('/ebook', fetcher)
  const {data: category, error: categoryErr, isLoading: categoryLoading} = useSWR("/category", fetcher)

  console.log(ebook)
  const [open, setOpen] = useState(false)
  const ebookFormModel = {
    title: '',
    description: '',
    price: '',
    discount: '',
    category: ''
  }
  const [ebookForm, setEbookForm] = useState(ebookFormModel)

  const handleEbookForm = (e)=>{
    const input = e.target
    const name = input.name
    const value = input.value
    setEbookForm({
      ...ebookForm,
      [name]: value
    })
  }

  const closeDrawer = ()=>{
    setEbookId(null)
    setOpen(false)
    setEbookForm(ebookFormModel)
  }

  const createEbook = async (e)=>{
    const toastId = toast.loading("Processing...", {position: "top-center"})
    try {
      e.preventDefault()
      await http.post("/ebook", ebookForm)
      closeDrawer()
      mutate('/ebook')
    }
    catch(err)
    {
      toast.error(err.response ? err.response.data.message : err.message, {
        position: 'top-center'
      })
    }
    finally {
      toast.done(toastId)
    }
  }
  const saveEbook = async (e)=>{
    const toastId = toast.loading("Processing...", {position: "top-center"})
    try {
      e.preventDefault()
      await http.put(`/ebook/${ebookId}`, ebookForm)
      closeDrawer()
      mutate('/ebook')
    }
    catch(err)
    {
      toast.error(err.response ? err.response.data.message : err.message, {
        position: 'top-center'
      })
    }
    finally {
      toast.done(toastId)
    }
  }

  const deleteEbook = async (id)=>{
    const toastId = toast.loading("Processing...", {position: "top-center"})
    try {
      await http.delete(`/ebook/${id}`)
      mutate('/ebook')
    }
    catch(err)
    {
      toast.error(err.response ? err.response.data.message : err.message, {
        position: 'top-center'
      })
    }
    finally {
      toast.done(toastId)
    }
  }

  const editEbook = (item)=>{
    setEbookId(item._id)
    setOpen(true)
    delete item._id
    setEbookForm(item)
  }

  // const uploadThumbnail = async (e, id)=>{
  //   try {
  //     const input = e.target
  //     const file = input.files[0]
  //     const formData = new FormData()
  //     formData.append("file", file)
  //     const {data} = await http.post("/storage", formData)
  //     await http.put(`/ebook/${id}`, {thumbnail: data.location})
  //     mutate('/ebook')
  //   }
  //   catch(err)
  //   {
  //     toast.error(err.response ? err.response.data.message : err.message)
  //   }
  // }

  const uploadEbook = async (e, id)=>{
    const toastId = toast.loading("Processing...", {position: "top-center"})
    try {
      const input = e.target
      const file = input.files[0]
      const formData = new FormData()
      console.log("filetesting",formData);
      formData.append("file", file)
      const {data} = await http.post("/storage", formData)
      await http.put(`/ebook/${id}?fieldType=array`, {ebook: data.key})
      mutate("/ebook") 
    }
    catch(err)
    {
      toast.error(err.response ? err.response.data.message : err.message)
    }
    finally {
      toast.done(toastId)
    }
  }

  const downloadEbook = async (e)=>{
    try {
      const select = e.target
      const key = select.value
      if(key === "ebooks")
        return toast.info("Please select a file to download", {position: "top-center"})

      const {data} = await http.post("/storage/download", {path: key})
      window.location = data.url
    }
    catch(err)
    {
      toast.error(err.response ? err.response.data.message : err.message)
    }
  }

  return (
    <div className="space-y-8 animate__animated animate__fadeIn">
      <button className="bg-indigo-500 px-6 py-2 rounded text-white font-medium" onClick={()=>setOpen(true)}>
        <i className="ri-add-line mr-2"></i>
        New Ebook
      </button>
      <div className="grid lg:grid-cols-4 gap-8">
        {
          ebook && ebook.map((item, index)=>(
            <div key={index}>
              <div className="relative">
                <img
                  src={item.thumbnail ? item.thumbnail : "/images/dummy.jpg"}
                />
                <input 
                  type="file"
                  accept="image/*"
                  className="opacity-0 absolute top-0 left-0 w-full h-full"
                  onChange={(e)=>uploadThumbnail(e, item._id)}
                />
              </div>
              <div className="px-4 pt-2 pb-4 border-l border-r border-b">
                <h1 className="text-[17px] font-medium capitalize mt-3 mb-1">{item.title}</h1>
                <div className="flex gap-2 items-center">
                  <label className="text-lg font-medium">₹{discount(item.price, item.discount)}</label>
                  <del>₹{item.price}</del> 
                  <label className="text-gray-500">({item.discount}% Off)</label>
                </div>
                <label className="text-sm text-gray-500">{moment(item.createdAt).format('MMM DD YYYY, hh:mm:ss A')}</label>
                <div className="mt-4 space-x-3">
                  <button className="bg-green-400 text-white px-2 py-1 rounded" onClick={()=>editEbook(item)}>
                    <i className="ri-edit-line"></i>
                  </button>

                  <button className="bg-rose-400 text-white px-2 py-1 rounded" onClick={()=>deleteEbook(item._id)}>
                    <i className="ri-delete-bin-line"></i>
                  </button>

                  <button className="bg-violet-400 text-white px-2 py-1 rounded relative">
                    <i className="ri-add-line"></i>
                    <input 
                      type="file"
                      className="border absolute top-0 left-0 w-full h-full opacity-0"
                      onChange={(e)=>uploadEbook(e,item._id)}
                      accept=".pdf"
                    />
                  </button>
                </div>
                {
                  item.ebook.length === 0 ? 
                  <label className="text-sm text-gray-500 mt-4 block">No Ebook Uploaded</label>
                  :
                  <select className="mt-4 border rounded p-2 w-full" onChange={downloadEbook}>
                    <option value="ebooks">Ebooks List</option>
                    {
                      item.ebook.map((book, bookIndex)=>(
                        <option value={book} key={bookIndex}>{book}</option>
                      ))
                    }
                  </select>
                }
              </div>
            </div>
          ))
        }
      </div>
      {
        open &&
        <div className="bg-black bg-opacity-90 fixed bottom-0 left-0 w-full h-full animate__animated animate__fadeIn animate__faster">
          <aside 
            className="w-[480px] bg-white h-full fixed top-0 right-0 animate__animated animate__slideInRight animate__faster"
          >
            <div>
              <div className="py-4 px-6 flex justify-between items-center border-b border-gray-100">
                <h1 className="text-[17px] font-medium capitalize">New Ebook</h1>
                <button onClick={closeDrawer}>
                  <i className="ri-close-line"></i>
                </button>
              </div>
              <div className="p-6">
                <form className="flex flex-col gap-8" onSubmit={ebookId ? saveEbook : createEbook}>
                  <input value={ebookForm.title} onChange={handleEbookForm} name="title" className="p-3 rounded border focus:outline-indigo-600" placeholder="Ebook title goes here" required />
                  <div className="flex gap-8">
                    <input value={ebookForm.price} onChange={handleEbookForm} type="number" name="price" className="p-3 rounded border focus:outline-indigo-600" placeholder="Price" required />
                    <input value={ebookForm.discount} onChange={handleEbookForm} type="number" name="discount" className="p-3 rounded border focus:outline-indigo-600" placeholder="Discount" />
                  </div>
                  <select 
                    value={ebookForm.category} 
                    onChange={handleEbookForm} 
                    name="category" 
                    className="p-3 rounded border focus:outline-indigo-600" 
                    placeholder="Category" 
                    required 
                  >
                    {
                      category && category.map((item, index)=>(
                        <option key={index} value={item.title} className="uppercase">
                          {item.title}
                        </option>
                      ))
                    }
                  </select>
                  <textarea value={ebookForm.description} name="description" onChange={handleEbookForm} className="p-3 rounded border focus:outline-indigo-600" placeholder="Description" rows={6}>

                  </textarea>
                  {
                    ebookId ?
                    <button className="bg-rose-600 text-white p-3 rounded font-medium">Save Ebook</button>
                    :
                    <button className="bg-violet-600 text-white p-3 rounded font-medium">Create Ebook</button>
                  }
                </form>
              </div>
            </div>
          </aside>
        </div>
      }
    </div>
  )
}

export default Ebook






// import { useState } from "react"
// import moment from 'moment'
// import http from "../../util/http"
// import useSWR, { mutate } from "swr"
// import fetcher from "../../util/fetcher"
// import discount from "../../util/discount"
// import Loader from "../shared/loader"
// import { toast } from "react-toastify"

// const Ebook = () => {
//   const { data, error, isLoading} = useSWR('/ebook',fetcher)

//   const [open, setOpen] = useState(false)
//   const [ebookEditId, setEbookEditId] = useState(null)
//   const model = {
//     title:'',
//     price:'',
//     discount:'',
//     description:''
//   }

//   const [ebookForm, setEbookForm] = useState(model);

//   const handleEbookForm = (e) =>{
//      const {name,value} = e.target;
//      setEbookForm({...ebookForm,
//       [name]:value
//      })
//   }

//   const createEbookForm = async (e) =>{
//     const toastId = toast.loading("Creating ebook",{
//       position:'top-center'
//     })
//     try{
//         e.preventDefault()
//         const res = await http.post('/ebook',ebookForm);
//         console.log(res);
//         mutate('/ebook');
//         closeDrawer();
//     }
//     catch(err){
//       toast.error(err.response ? err.response.data.message : err.message,{
//         position: 'top-center'
//       })
//     }
//     finally{
//       toast.done(toastId)
//     }
//   }

//   const deleteEbook = async(id) =>{
//     try{
//       const res = await http.delete(`/ebook/${id}`)
//       mutate('/ebook')
//       console.log(res);
//     }
//     catch(err){
//       toast.error(err.response ? err.response.data.message : err.message,{
//         position: 'top-center'
//       })
//     }
//   }

//   const handleEditForm = (item) =>{
//     setEbookEditId(item._id)
//     setOpen(true)
//     delete item._id; 
//     setEbookForm(item);
//   }

//   const saveProduct = async () =>{
//     try{
//       const res = await http.put(`/ebook/${ebookEditId}`,ebookForm);
//       console.log(res);
//     }
//     catch(err){
//       toast.error(err.response ? err.response.data.message : err.message,{
//         position: 'top-center'
//       })
//     }
//   }

//   const closeDrawer = () =>{
//     setEbookForm(model);
//     setOpen(false)
//   }

//   if(error)
//     return "No Data"  

//   if(isLoading)
//     return <Loader/>

//   return (
//     <div className="space-y-8 animate__animated animate__fadeIn">
//       <button className="bg-indigo-500 px-6 py-2 rounded text-white font-medium" onClick={()=>setOpen(true)}>
//         <i className="ri-add-line mr-2"></i>
//         New Ebook
//       </button>
//       <div className="grid lg:grid-cols-4 gap-8">
//         {
//           data && data.map((item, index)=>(
//             <div key={index}>
//               <img
//                 src={item.thumbnail ? item.thumbnail : "https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?ixid=2yJhcHBfaWQiOjEyMDd9&fm=jpg&w=300&fit=max"}
//               />
//               <div className="px-4 pt-2 pb-4 border-l border-r border-b">
//                 <h1 className="text-[17px] font-medium capitalize mt-3 mb-1">{item.title}</h1>
//                 <div className="flex gap-2 items-center">
//                   <label className="text-lg font-medium">₹{discount(item.price,item.discount)}</label>
//                   <del>₹{item.price}</del> 
//                   <label className="text-gray-500">({item.discount}% Off)</label>
//                 </div>
//                 <label className="text-sm text-gray-500">{moment(item.createdAt).format('MMM DD YYYY, hh:mm:ss A')}</label>
//                 <div className="mt-4 space-x-3">
//                   <button className="bg-green-400 text-white px-2 py-1 rounded" onClick={()=>handleEditForm(item)}>
//                     <i className="ri-edit-line"></i>
//                   </button>

//                   <button className="bg-rose-400 text-white px-2 py-1 rounded" onClick={()=>deleteEbook(item._id)}>
//                     <i className="ri-delete-bin-line"></i>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))
//         }
//       </div>
//       {
//         open &&
//         <div className="bg-black bg-opacity-90 fixed bottom-0 left-0 w-full h-full animate__animated animate__fadeIn animate__faster">
//           <aside 
//             className="w-[480px] bg-white h-full fixed top-0 right-0 animate__animated animate__slideInRight animate__faster"
//           >
//             <div>
//               <div className="py-4 px-6 flex justify-between items-center border-b border-gray-100">
//                 <h1 className="text-[17px] font-medium capitalize">New Ebook</h1>
//                 <button onClick={closeDrawer}>
//                   <i className="ri-close-line"></i>
//                 </button>
//               </div>
//               <div className="p-6">
//                 <form className="flex flex-col gap-8" onSubmit={ebookEditId ? saveProduct : createEbookForm}>
//                   <input value={ebookForm.title}  onChange={handleEbookForm} name="title" className="p-3 rounded border focus:outline-indigo-600" placeholder="Ebook title goes here" type="text" />
//                   <div className="flex gap-8">
//                     <input value={ebookForm.price} onChange={handleEbookForm} name="price" className="p-3 rounded border focus:outline-indigo-600" placeholder="price" type="number" />
//                     <input value={ebookForm.discount} onChange={handleEbookForm} name="discount" className="p-3 rounded border focus:outline-indigo-600" placeholder="discount" type="number" />
//                   </div>
//                   <textarea value={ebookForm.description} onChange={handleEbookForm} name="description" className="p-3 rounded border focus:outline-indigo-600" placeholder="Description"></textarea>
//                   {
//                     ebookEditId ?
//                     <button className="bg-rose-600 text-white p-3 rounded font-medium">Save</button>
//                     :
//                     <button className="bg-violet-600 text-white p-3 rounded font-medium">Create Ebook</button>
                    
//                   }
//                 </form>
//               </div>
//             </div>
//           </aside>
//         </div>
//       }
//     </div>
//   )
// }

// export default Ebook