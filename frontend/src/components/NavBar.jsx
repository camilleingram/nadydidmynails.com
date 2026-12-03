import React from 'react'
import { BsBag, BsPerson } from "react-icons/bs";
import { LuUser } from "react-icons/lu";

const NavBar = () => {
  return (
    <nav className="py-5 px-4 w-full bg-off-white sticky top-0 z-30  shrink-0 grid grid-cols-[1fr_auto_1fr] justify-center items-center lg:gap-15 md:p-7">
        <div className="w-[25%] max-w-[2.5rem] flex flex-col gap-1.5 md:gap-2 lg:hidden">
            <div className="border-[0.75px] border-soft-black "></div>
            <div className="border-[0.75px] border-soft-black "></div>
            <div className="border-[0.75px] border-soft-black  "></div>
        </div>
        <div className="hidden lg:flex lg:w-auto lg:gap-8 lg:translate-y-0.5">
          <p className="font-[perandoryCondensed] font-light text-soft-black ">Home</p>
          <p className="font-[perandoryCondensed] font-light text-soft-black ">Shop</p>
          <p className="font-[perandoryCondensed] font-light text-soft-black ">About</p>
          <p className="font-[perandoryCondensed] font-light text-soft-black ">Contact</p>
        </div>
        <h1 className=" justify-self-center text-soft-black font-[sloop] text-[1.5rem]  md:text-[1.75rem] lg:text-[2rem] ">Nadydidmynails</h1>
        {/* <img src={cartIcon} alt="Shopping cart" className="w-[7%] max-w-[1.8rem] md:w-[4%] lg:w-[30%] stroke-soft-black lg:justify-self-end"/> */}
        <div className="flex gap-3 items-end justify-self-end">
          {/* <BsPerson color="var(--color-soft-black)" size={24} title="Account Icon" viewBox="2 2 12 12" style={{stroke: "var(--color-off-white)", strokeWidth:"0.3px"}}  /> */}
          <BsBag color= "var(--color-soft-black) "size={26} title="Cart Icon"  style={{stroke: "var(--color-off-white)", strokeWidth:"0.3px"}} />
        </div>
        
    </nav>
  )
}

export default NavBar


