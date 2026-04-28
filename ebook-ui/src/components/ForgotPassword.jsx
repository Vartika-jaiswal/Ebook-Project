import { useEffect, useState } from "react"
import { Link,useNavigate, useParams, useSearchParams } from "react-router-dom"
import axios from "axios"
import http from "../util/http";
import { toast } from "react-toastify";
axios.defaults.withCredentials = true;   // it is used to demand any credentials form backend

const ForgotPassword = ()=>{
    const [handleUserLogin, setHandleUserLogin] = useState({
        email:"",
        password:""
    })
    const navigate = useNavigate()
     
    const [loading,setLoading]= useState(false)
    const [sent,setSent] = useState(false)
    const [params] = useSearchParams()
    console.log(params.get("token"))

    useEffect(()=>{
        const t = params.get("token")

        if(t){
            checkToken(t)
        }
        else{
            setSent(false)
        }
    },[params])

    const checkToken = async (token) =>{
        try{
            const options = {
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                }
            await axios.post('/user/forgot-session',{},options)
            setSent(true)
        }
        catch(err){
            setSent(false)
        }
    }

    const handleLogin = (e) =>{
            e.preventDefault();
            const name =  e.target.name;
            const value = e.target.value;
            console.log(name,value);
            setHandleUserLogin({
                ...handleUserLogin,
                   [name] : value
                }
            )
    }

    const forgotPassword = async (e) =>{
        try{
            e.preventDefault();
            console.log(handleUserLogin);
            setLoading(true)
            const {data} = await axios.post('/user/forgot-password',handleUserLogin);
            console.log("forgotPassword",data);
        }
        catch(err){
            toast.error(err.response ? err.response.data.message : err.message);
            console.log(err.message)
        }
        finally{
            setLoading(false)
        }
    }

    const savePassword = async (e)=>{
        try{
            e.preventDefault()
            const options = {
                headers:{
                    Authorization: `Bearer ${params.get("token")}`
                }
            }
            const {data} = await axios.post("/user/change-password",handleUserLogin,options)
            console.log(data);
            toast.success("Password changed, please wait while we are redirecting you")
            setTimeout(()=>{
                navigate("/login")
            },3000)
        }
        catch(err){
            toast.error(err.response ? err.response.data.message : err.message);
           console.log(err.message)
        }
    }

    return (
        <div className="bg-gray-200 min-h-screen flex justify-center items-center animate__animated animate__fadeIn">
            <div className="bg-white rounded-lg w-[480px] p-6 animate__animated animate__pulse">
                <h1 className="text-2xl font-semibold mb-4 text-center">Forgot Password</h1>
                {
                    !sent && 
                <form className="flex flex-col gap-5" onSubmit={forgotPassword}>
                    <div className="flex flex-col gap-2">
                        <label className="font-medium text-base">Email</label>
                        <input 
                            className="border border-gray-300 rounded p-2"
                            placeholder="mail@gmail.com"
                            name="email"
                            onChange={handleLogin}
                        />
                    </div>
                       {
                        loading?
                        <button disabled type="button" className="bg-gray-300 text-white p-2 rounded font-medium">Loading...</button>
                        :
                        <button className="bg-indigo-600 text-white p-2 rounded font-medium">Proceed</button>
                       }
                </form>
                }
                {
                    sent && 
                <form className="flex flex-col gap-5" onSubmit={savePassword}>
                    <div className="flex flex-col gap-2">
                        <label className="font-medium text-base">New Password</label>
                        <input 
                            className="border border-gray-300 rounded p-2"
                            placeholder="******"
                            name="password"
                            onChange={handleLogin}
                        />
                    </div>
                    <button className="bg-rose-600 text-white p-2 rounded font-medium">Save</button>
                </form>
                }
                <div className="flex gap-2 mt-4">
                    <label className="text-gray-500">I Have an account ?</label>
                    <Link to="/login" className="text-blue-600">Login</Link>
                </div>
                <div className="flex gap-2 mt-4">
                    <Link to="/signup" className="text-violet-600">Create an account?</Link>
                </div>
            </div>
        </div>
    )
}

export default ForgotPassword