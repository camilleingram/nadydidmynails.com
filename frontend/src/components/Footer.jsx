import React from 'react'
import { BsInstagram, BsTiktok } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className=" bg-main-green w-full flex flex-wrap justify-center text-off-white py-6">
      <div className="flex flex-col gap-5 px-6 pt-6">
        <p className="font-[perandoryCondensed] w-[77%] text-[2.25rem] sm:w-[60%]">Be the first to know about exclusive deals and new releases</p>
        {/* add action and method attributes */}
        <form name="mailing-list" className="flex flex-col justify-center self-center gap-4 w-full pb-12">
          <label for="mailing-email" className="sr-only">Enter your email</label>
          <input type="email" id="mailing-email" placeholder="Email" className="bg-off-white px-2 py-2 font-[perandorySemiCondensed] text-soft-black font-light placeholder:text-soft-black placeholder:opacity-65 shrink-0 md:w-[70%]" />
          <button type="submit" className="bg-burgundy py-2 font-[perandorySemiCondensed] text-off-white  text-center md:w-[30%]">Join now</button>
        </form>
      </div>

      <div className="flex flex-col w-full text-off-white border-y border-off-white ">
        <p className="font-[perandorySemiCondensed] text-[1.25rem] py-2 border-b border-off-white pl-6">contact us</p>
        <p className="font-[perandorySemiCondensed] text-[1.25rem] py-2 border-b border-off-white pl-6">about us</p>
        <p className="font-[perandorySemiCondensed] text-[1.25rem] py-2 border-b border-off-white pl-6">sizing guide</p>
        <p className="font-[perandorySemiCondensed] text-[1.25rem] py-2 pl-6">policies</p>
      </div>

      <div className=" w-full flex flex-col gap-8 items-center justify-center pt-8">
        <h3 className="w-full text-center font-[sloop] text-[3rem] -translate-x-3  h-[4.75rem]">Nadydidmynails</h3>
        <div className="flex gap-8">
          <BsInstagram size={32}/>
          <BsTiktok size={30}/>
        </div>
        <p className=" w-full text-center font-[perandoryRegular] text-[0.75rem]">&copy; 2026 Nadydidmynails. All rights reserved.</p>
      </div>
      
      
    </footer>
  )
}

export default Footer