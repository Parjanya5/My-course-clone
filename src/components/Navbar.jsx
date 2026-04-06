import { Menu, X } from "lucide-react";
import { useState } from "react";


export default function Navbar(){

    const [mobilemenu,setmobilemenu] = useState(false)
    return(
        <>
        <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
                <div className="flex items-center space-x-1 group cursor-pointer">
                <div>
                    <img src="/logo.gif" alt=" !oops" className="w-6 h-6 sm:h-8 sm:w-8" />
                </div>
                <span className="text-lg sm:text-xl md:text-2xl font-medium">
                    <span className="text-white">Code</span>
                    <span className="text-blue-600">Flow</span>
                </span>
                </div>

                {/* Nav links */}
                <div className=" hidden md:flex items-center space-x-6 lg:space-x-8">
                    <a href="#Features" className="text-gray-300 hover:text-white text-sm lg:text-base">Features</a>
                    <a href="#Pricing" className="text-gray-300 hover:text-white text-sm lg:text-base">Pricing</a>
                    <a href="#Textmonials" className="text-gray-300 hover:text-white text-sm lg:text-base">Textmonials</a>
                </div>

                {/* Button */}
                <button className="md:hidden text-gray-300 hover:text-white p-2" onClick={()=> setmobilemenu((prev)=> !prev)}>
                    {mobilemenu ? <X className="w-5 h-5 sm:w-6 sm:h-6"/> : <Menu className="w-5 h-5 sm:w-6 sm:h-6"/>}
                </button>
            </div>
           </div>

           {mobilemenu && (
            <div className="md:hidden bg-slate-900/95  backdrop-blur-lg border-slate-800 border-t slide-in-from-top animate.in duration-300 ">
                     <div className="px-4 py-4 sm:px-6 sm:py-6 space-y-3 sm:space-y-4">
                    <a href="#Features" className="block text-gray-300 hover:text-white text-sm lg:text-base" onClick={()=>{setmobilemenu((prev)=>!prev)}}>Features</a>
                    <a href="#Pricing" className="block text-gray-300 hover:text-white text-sm lg:text-base" onClick={()=>{setmobilemenu((prev)=>!prev)}}>Pricing</a>
                    <a href="#Textmonials" className="block text-gray-300 hover:text-white text-sm lg:text-base" onClick={()=>{setmobilemenu((prev)=>!prev)}}>Textmonials</a>
                </div> 
            </div>
           )}
        </nav>
        </>
    )
}