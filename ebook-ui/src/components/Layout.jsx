import { Link, useNavigate, Outlet } from "react-router-dom"
import { useState } from "react"
import { toast } from "react-toastify"
import axios from "axios"
import { useContext } from "react"
import Context from "../util/Context"

const Layout = () => {

  const [menuOpen, setMenuOpen] = useState(false)
  const [open,setOpen] = useState(false);
  const navigate = useNavigate()
  const {session,setSession,sessionLoading, setSessionLoading} = useContext(Context);

  const accountMenu = [
    {
      label:"Dashboard",
      link: session?.role === "user" ? "/app/ebook" : "/admin/ebook",
      icon:"ri-apps-2-line"
    },
    {
      label:"Logout",
      link:"/app/logout",
      icon:"ri-logout-circle-r-line" 
    }
]   

const onAccountMenuClick = async (link) =>{
    try{
        if(link === "/app/logout")
        {
            console.log("logoutttt")
            const {data} = await axios.get('/user/logout')
            setSession(null)
            setSessionLoading(false);
            console.log("datadd",data)
            return navigate('/')
        }
        navigate(link)
    }
    catch(err)
    {
        toast.error(err.response ? err.response.data.message : err.message)
    }
}

  return (
    <div className="flex flex-col min-h-screen">

      <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg sticky top-0 z-50">
        <div className="flex justify-between items-center">

          <Link to="/" className="text-2xl font-bold flex items-center gap-2">
            <i className="ri-book-open-line"></i>
            ebook
          </Link>

          <div className="hidden md:flex items-center gap-10 text-lg font-medium">

            <Link to="/" className="flex items-center gap-2 hover:text-gray-200 transition">
              <i className="ri-home-line"></i>
              Home
            </Link>
            
            {
                !sessionLoading && !session &&
                <>
                    <Link to="/login" className="flex items-center gap-2 hover:text-gray-200 transition">
                    <i className="ri-login-box-line"></i>
                    Login
                    </Link>

                    <Link to="/signup" className="flex items-center gap-2 hover:text-gray-200 transition">
                    <i className="ri-user-add-line"></i>
                    Signup
                    </Link>

                </> 
            }

            {
                !sessionLoading && session &&

             <button className="text-white capitalize relative" onClick={()=>setOpen(!open)}>
                <i className="ri-user-line mr-2 "></i>
                {session.fullname}
                {
                  open && 
                    <div className="py-2 flex flex-col min-w-[150px] bg-white shadow-lg rounded-lg absolute top-12 right-0">
                        <label className="text-zinc-500 lowercase">
                            <i className="ri-mail-ai-line mr-2"></i>
                            {session.email}
                        </label>
                    {
                        accountMenu.map((item,index)=>(
                            <button key={index} onClick={()=>onAccountMenuClick(item.link)} className="text-zinc-500 text-left px-2 py-2.5 hover:bg-gray-100 ">
                                <i className={`${item.icon} mr-2`}></i>
                                <label>{item.label}</label>
                            </button>
                        ))
                    }
                    </div>
                }

            </button>
            }

          </div>

          {/* Hamburger */}
          <button 
            className="md:hidden text-2xl"
            onClick={()=>setMenuOpen(!menuOpen)}
          >
            <i className={menuOpen ? "ri-close-line" : "ri-menu-line"}></i>
          </button>

        </div>

        {/* Mobile Menu */}
        {
          menuOpen &&
          <div className="flex flex-col mt-4 gap-4 md:hidden text-lg font-medium">

             {
                !sessionLoading && !session &&
                <>
                    <Link to="/login" className="flex items-center gap-2 hover:text-gray-200 transition">
                    <i className="ri-login-box-line"></i>
                    Login
                    </Link>

                    <Link to="/signup" className="flex items-center gap-2 hover:text-gray-200 transition">
                    <i className="ri-user-add-line"></i>
                    Signup
                    </Link>

                </>
            }

            {
                !sessionLoading && session &&

             <button className="text-white capitalize relative" onClick={()=>setOpen(!open)}>
                <i className="ri-user-line mr-2 "></i>
                {session.fullname}
                {
                  open && 
                    <div className="py-2 flex flex-col min-w-[150px] bg-white shadow-lg rounded-lg absolute top-12 right-0">
                        <label className="text-zinc-500 lowercase">
                            <i className="ri-mail-ai-line mr-2"></i>
                            {session.email}
                        </label>
                    {
                        accountMenu.map((item,index)=>(
                            <button key={index} onClick={()=>onAccountMenuClick(item.link)} className="text-zinc-500 text-left px-2 py-2.5 hover:bg-gray-100 ">
                                <i className={`${item.icon} mr-2`}></i>
                                <label>{item.label}</label>
                            </button>
                        ))
                    }
                    </div>
                }

            </button>
            }

          </div>
        }
      </nav>

      {/* ---------------- MAIN ---------------- */}

      <section className="flex-grow bg-gray-100 p-6">
        <Outlet/>
      </section>

      {/* ---------------- FOOTER ---------------- */}

      <footer className="bg-gray-900 text-gray-300 px-8 py-14 mt-10">

        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-2 mb-4">
              <i className="ri-book-open-line"></i>
              ebook
            </h1>
            <p className="text-sm leading-6">
              Discover thousands of ebooks from various categories.
              Read anytime anywhere and enhance your knowledge with our platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xl text-white mb-3 font-semibold">Quick Links</h2>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/login" className="hover:text-white">Login</Link></li>
              <li><Link to="/signup" className="hover:text-white">Signup</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h2 className="text-xl text-white mb-3 font-semibold">Categories</h2>
            <ul className="space-y-2">
              <li>Technology</li>
              <li>Fiction</li>
              <li>Business</li>
              <li>Education</li>
              <li>Health</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xl text-white mb-3 font-semibold">Contact</h2>
            <p>Email: support@ebook.com</p>
            <p>Phone: +91 99999 99999</p>

            <div className="flex gap-4 mt-4 text-xl">
              <i className="ri-facebook-fill hover:text-white cursor-pointer"></i>
              <i className="ri-instagram-line hover:text-white cursor-pointer"></i>
              <i className="ri-twitter-x-line hover:text-white cursor-pointer"></i>
              <i className="ri-linkedin-fill hover:text-white cursor-pointer"></i>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
          © 2026 ebook. All Rights Reserved.
        </div>

      </footer>

    </div>
  )
}

export default Layout
