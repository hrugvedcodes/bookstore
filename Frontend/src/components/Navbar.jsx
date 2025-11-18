import { useState } from "react";
import { FiSearch, FiSun, FiMoon } from "react-icons/fi";
 import { Link } from "react-router-dom";
import Login from "./Login";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const toggleTheme = () => {
    const newTheme = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    setDark(!dark);
  };

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] md:w-[85%] lg:w-[75%] backdrop-blur-2xl bg-base-100/60 border border-white/20 dark:border-white/10 rounded-2xl shadow-xl z-50 px-6 py-3 font-body">

      <div className="flex items-center justify-between">
        
        {/* Logo */}
        <a className="btn btn-ghost normal-case text-4xl font-logo">
  BookStore
</a>


        {/* Desktop Nav */}
       

<div className="hidden lg:flex items-center gap-10 text-lg">

  <div className="group relative cursor-pointer">
    <Link to="/">Home</Link>
    <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-gradient-to-r from-primary to-secondary rounded-full group-hover:w-full transition-all duration-300"></span>
  </div>

  <div className="group relative cursor-pointer">
    <Link to="/create">Courses</Link>
    <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-gradient-to-r from-primary to-secondary rounded-full group-hover:w-full transition-all duration-300"></span>
  </div>

  <div className="group relative cursor-pointer">
    <Link to="/about">About</Link>
    <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-gradient-to-r from-primary to-secondary rounded-full group-hover:w-full transition-all duration-300"></span>
  </div>

  <div className="group relative cursor-pointer">
    <Link to="/contact">Contact</Link>
    <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-gradient-to-r from-primary to-secondary rounded-full group-hover:w-full transition-all duration-300"></span>
  </div>

</div>


        {/* Search + Toggle + Button */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Search Bar */}
          <div className="flex items-center gap-2 bg-base-200 dark:bg-base-300 px-4 py-2 rounded-full shadow-inner">
            <FiSearch size={18} className="opacity-70" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent outline-none w-32"
            />
          </div>

          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="btn btn-circle btn-ghost border border-base-content/10 hover:scale-110 transition">
            {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          {/* Button */}
          <button onClick={()=>{
            document.getElementById("my_modal_3").showModal()
          }} className="btn px-6 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transition">
            Login
          </button>
          <Login/>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden btn btn-ghost" onClick={() => setOpen(!open)}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
            viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="mt-4 lg:hidden flex flex-col gap-4 pb-4 border-t border-base-content/10 pt-4">
          <div className="flex flex-col gap-3 text-lg">
            <a href="/">Home</a>
            <a href="/course">Courses</a>
            <a>About</a>
            <a>Contact</a>
          </div>

          {/* Mobile Search */}
          <div className="flex items-center gap-2 bg-base-200 dark:bg-base-300 px-4 py-2 rounded-full shadow-inner">
            <FiSearch size={18} className="opacity-70" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent outline-none w-full"
            />
          </div>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className="btn btn-outline rounded-full"
          >
            Toggle Theme
          </button>

          {/* Button */}
          <button  className="btn btn-primary rounded-full">
            Login
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
