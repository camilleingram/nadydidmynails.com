import React from 'react'
import { BsInstagram, BsTiktok } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className=" bg-main-green w-full flex flex-wrap justify-center text-off-white py-6 md:grid md:grid-cols-2 md:gap-y-8 md:gap-x-20 md:px-5 lg:px-15 ">
      <div className="flex flex-col gap-5 px-6 pt-6 md:pt-0 md:justify-center md:gap-3 md:p-0 md:justify-self-center lg:justify-self-start">
        <p className="font-[perandoryCondensed] w-[77%] text-[2.25rem] sm:w-[60%] md:text-[1.5rem] md:w-[80%]">Be the first to know about exclusive deals and new releases</p>
        {/* add action and method attributes */}
        <form name="mailing-list" className="flex flex-col justify-center self-center gap-4 w-full pb-12 md:self-start md:p-0 md:flex-row md:gap-0 md:w-[90%]">
          <label for="mailing-email" className="sr-only">Enter your email</label>
          <input type="email" id="mailing-email" placeholder="Email" className="bg-off-white px-2 py-2 font-[perandorySemiCondensed] text-soft-black placeholder:text-soft-black placeholder:opacity-65 shrink-0 md:py-1 md:w-[70%]" />
          <button type="submit" className="bg-burgundy py-2 font-[perandorySemiCondensed] text-off-white text-center  md:py-1 md:w-[30%]">Join now</button>
        </form>
      </div>

      <div className="flex flex-col w-full border-y border-off-white md:border-none md:flex-row md:justify-end md:gap-6 lg:gap-10 xl:gap-15">
        <div className="hidden md:flex flex-col gap-3">
          <p className="font-[perandoryRegular] text-off-white">Acoount</p>
          <p className="text-[0.875rem] font-[perandorySemiCondensed] text-off-white">Sign In</p>
        </div>

        <div className="hidden md:flex flex-col gap-3">
          <p className="font-[perandoryRegular] text-off-white">Social</p>
          <ul className="text-[0.875rem] font-[perandorySemiCondensed] text-off-white">
            <li><p className="">Instagram</p></li>
            <li><p className="">Tiktok</p></li>
          </ul>
        </div>
        
        <div className="flex flex-col gap-3">
          <p className="hidden font-[perandoryRegular] md:block">About</p>
          <ul className="font-[perandorySemiCondensed] text-[0.875rem]">
            <li><p className="py-2 border-b border-off-white pl-6 md:border-none md:p-0">Contact us</p></li>
            <li><p className="py-2 border-b border-off-white pl-6 md:border-none md:p-0">About us</p></li>
            <li><p className="py-2 border-b border-off-white pl-6 md:border-none md:p-0">Sizing guide</p></li>
            <li><p className="py-2 pl-6 md:hidden">Policies</p></li>
          </ul>
        </div>

        <div className="hidden md:flex flex-col gap-3">
          <p className="font-[perandoryRegular] text-off-white">Information</p>
          <ul className="font-[perandorySemiCondensed] text-[0.875rem]">
            <li><p className="">Privacy Policy</p></li>
            <li><p className="">Return Policy</p></li>
            <li><p className="">Terms of service</p></li>
          </ul>
        </div>
      </div>

      <div className=" w-full flex flex-col gap-8 items-center justify-center pt-8 md:pt-0 md:gap-2 md:col-start-1 md:col-end-3">
        {/* <h3 className="w-full text-center font-[sloop] text-[3rem] -translate-x-3  h-[4.75rem]">Nadydidmynails</h3> */}
        <div className="flex gap-8 md:gap-">
          <BsInstagram size={32} className="md:hidden"/>
          <BsTiktok size={30} className="md:hidden"/>
          
        </div>
        <p className=" w-full text-center font-[perandoryRegular] text-[0.75rem]">&copy; 2026 Nadydidmynails. All rights reserved.</p>
      </div>
      
      
    </footer>
  )
}

export default Footer