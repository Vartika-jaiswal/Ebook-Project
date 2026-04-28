import axios from "axios";
import { useState } from "react"
import useSWR, { mutate } from 'swr'
import fetcher from "../../util/fetcher";
import Loader from "../shared/loader";
axios.defaults.baseURL = "http://localhost:8080"

const Settings = () => {
  const [active, setActive] = useState(0)

  const Category = ()=>{
    const [form, setForm] = useState({
    title: ''
  });

  const {data,error,isLoading} = useSWR('/category',fetcher)
  const createCategory = async (e)=>{
    try{
      e.preventDefault();
      console.log(form);
      await axios.post('/category',form);
      mutate('/category')
      setForm({title:''})
    }
    catch(err){
      console.log(err.message)
    }
  }

  const deleteCategory = async(id) =>{
     try{
          const res= await axios.delete(`/category/${id}`)
          mutate('/category')
          console.log(res);
     }
     catch(err){
      console.log(err.message)
     }
  }

    if(isLoading) return <Loader/>

    if(error)
      console.log(error.message);

    return (
      <div className="space-y-6">
        <div className="grid lg:grid-cols-8 gap-6">
          {
            data && data.map((item, index)=>(
              <button key={index} className="bg-gray-50 text-black border border-dashed py-2 rounded capitalize" >
                {item.title}
                <i className="ri-delete-bin-4-line ml-2 text-rose-500" onClick={()=>deleteCategory(item._id)}></i>
              </button>
            ))
          }
        </div>
        <div>

          <form className="space-x-2" onSubmit={createCategory}>
            <input 
              name="title"
              value={form.title}
              className="border rounded py-2 px-3 w-[350px] focus:outline-indigo-500"
              placeholder="Enter category name"
              onChange={(e)=>setForm({
                  title: e.target.value
              })}
            />
            <button className="bg-indigo-500 text-white py-2 px-4 rounded" >
              <i className="ri-add-line mr-1"></i>
              Add
            </button>
          </form>
        </div>
      </div>
    )
  }


  const tabs = [
    {
      label: "category",
      children: <Category />
    }
  ]

  return (
    <div className="animate__animated animate__fadeIn">
      <div className="flex gap-4">
          {
            tabs.map((item, index)=>(
              <button 
                key={index}
                className="capitalize text-slate-500 px-4 py-2 rounded hover:bg-gray-100"
                onClick={()=>setActive(index)}
                style={{
                  background: active === index ? '#6366f1' : null,
                  color: active === index ? '#ffffff' : null
                }}
              >
                {item.label}
              </button>
            ))
          }
      </div>
      <div className="h-px bg-gray-100 mt-6" />
      <div className="py-6 px-2">
          {tabs[active].children}
      </div>
    </div>
  )
}

export default Settings