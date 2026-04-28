import 'animate.css';
import 'remixicon/fonts/remixicon.css';
import Home from './components/Home';
import Login from './components/Login'
import Signup from './components/Signup';
import NotFound from './components/NotFound';
import Layout from './components/Layout';
import AdminLayout from './components/Admin/AdminLayout'
import UserLayout from './components/User/UserLayout'
import Dashboard from './components/Admin/Dashboard';
import Ebook from './components/Admin/Ebook'
import UserEbook from './components/User/Ebook'
import Otp from './components/Admin/Otp';
import Settings from './components/Admin/Settings';
import { ToastContainer, toast } from 'react-toastify';
import Context from './util/Context';

import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'
import { useEffect, useState } from 'react';
import http from './util/http';
import Orders from './components/Admin/Orders';
import ForgotPassword from './components/ForgotPassword';

const App = ()=>{


  const [session,setSession] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(null);

  useEffect(()=>{
    getSession();
  },[])

  const getSession = async ()=>{
    try{
      setSessionLoading(true);
      const {data} = await http.get('/user/session');
      setSession(data);

    }
    catch(err){
      console.log(err.message);
    }
    finally{
      setSessionLoading(false);
    }
  }
  
  if(sessionLoading)
    return "loading..."


  return (
    <Context.Provider value={{session,setSession,sessionLoading,setSessionLoading}}>
      <BrowserRouter>
        <Routes>
          <Route  element={<Layout/>}>
            <Route path="/" element={<Home />} />
          </Route>

          {/* independent route */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/otp" element={<Otp/>} />
          <Route path='/forgot-password' element={<ForgotPassword/>}/>

        {/* admin route */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="ebook" element={<Ebook />} />
            <Route path="orders" element={<Orders />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* user router */}
          <Route path="/app" element={<UserLayout />}>
            <Route path="ebook" element={<UserEbook />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </Context.Provider>
  )
}

export default App