import React from 'react'

import cartIcon from "../assets/cart-icon.svg"

const NavBar = () => {
  return (
    <nav className="p-5 w-full bg-off-white flex items-center justify-between sticky top-0 z-30  shrink-0 md:p-7 lg:grid lg:grid-cols-[auto_auto_1fr] lg:justify-center lg:items-center lg:gap-15 ">
        <div className="w-[8%] max-w-[2rem] md:max-w-[5%] flex flex-col gap-1 md:gap-1.5 lg:hidden">
            <div className="border-solid border-burgundy border-[1.2px] rounded-lg"></div>
            <div className="border-solid border-burgundy border-[1.2px] rounded-lg"></div>
            <div className="border-solid border-burgundy border-[1.2px] rounded-lg"></div>
        </div>
        <div className="hidden lg:flex lg:w-auto lg:gap-8 lg:translate-y-0.5">
          <p className="font-[perandoryCondensed] font-light text-soft-black ">Home</p>
          <p className="font-[perandoryCondensed] font-light text-soft-black ">Shop</p>
          <p className="font-[perandoryCondensed] font-light text-soft-black ">About</p>
          <p className="font-[perandoryCondensed] font-light text-soft-black ">Contact us</p>
        </div>
        <h1 className="text-soft-black font-[sloop] text-[1.5rem] md:text-[1.75rem] lg:justify-self-start lg:text-[2rem] ">Nadydidmynails</h1>
        <img src={cartIcon} alt="Shopping cart" className="w-[7%] max-w-[1.8rem] md:w-[4%] lg:w-[30%] stroke-soft-black lg:justify-self-end"/>
    </nav>
  )
}

export default NavBar


