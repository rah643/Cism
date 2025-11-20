
import React, { useState } from "react";
import { Shield, BookOpen, Laptop, AlertTriangle, Menu, X, SunMoon } from "lucide-react";

export const Navbar = (props) => {
      const [menuOpen, setMenuOpen] = useState(false);
  return (
   
  <>
       <nav className={props.dark ? "bg-gray-800 shadow-md fixed top-0 left-0 w-full z-50 text-white" : "bg-white shadow-md fixed top-0 left-0 w-full z-50 text-gray-900"}>
               <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
                 <h1 className="text-2xl font-bold text-indigo-400">CISM Mastery</h1>
       
                
                 <div className="hidden md:flex space-x-6 text-lg font-medium">
                   <a href="#why" className="hover:text-indigo-300">Why Us</a>
                   <a href="#modules" className="hover:text-indigo-300">Modules</a>
                   <a href="#enroll" className="hover:text-indigo-300">Enroll</a>
                 </div>
       
                
                 <button
                   className="md:hidden"
                   onClick={() => setMenuOpen(!menuOpen)}
                 >
                   {menuOpen ? <X size={28} /> : <Menu size={28} />}
                 </button>
               </div>
       
              
               {menuOpen && (
                 <div className={props.dark ? "bg-gray-700 text-white md:hidden flex flex-col px-6 pb-4" : "bg-gray-100 text-gray-900 md:hidden flex flex-col px-6 pb-4"}>
                   <a href="#why" onClick={() => setMenuOpen(false)} className="py-2 text-lg border-b">Why Us</a>
                   <a href="#modules" onClick={() => setMenuOpen(false)} className="py-2 text-lg border-b">Modules</a>
                   <a href="#enroll" onClick={() => setMenuOpen(false)} className="py-2 text-lg">Enroll</a>
                 </div>
               )}
             </nav>
       


   </>
  )
}
