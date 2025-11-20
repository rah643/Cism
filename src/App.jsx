import React, { useState } from "react";
import {  SunMoon } from "lucide-react";
import { Navbar } from "./components/Navbar";
import Data from "./assets/Data";
import { Section } from "./components/Section";
import SectionB from "./components/SectionB";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Enroll from "./components/Enroll";

export default function CismLandingPage() {
  const [dark, setDark] = useState(false);


  return (
    <div className={dark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"}>
    <Navbar dark={dark}  />
    
  <Header/>
      

  <Section/>
    
  <SectionB/>
      
      
  <Enroll/>
  

    <Footer/>

      {/* change view Mode */}
      <div className="fixed bottom-5  right-5">
        <SunMoon size={60}
          onClick={() => setDark(!dark)}
          className={dark ? "bg-white text-black px-4 py-2 rounded-lg shadow-md" 
            : "bg-gray-900 text-white px-4 py-2 rounded-lg shadow-md"}
       
        />
          
        
      </div>
    </div>
  );
}