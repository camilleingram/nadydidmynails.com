import React from 'react'
import animalPrintImg from "../assets/red-nails.png"
const FavoriteCard = () => {
  return (
    <div className=" w-[33%] grid grid-rows-[1fr_auto] shrink-0 md:w-[32%]">
          <div className="w-full ">
            <img src={animalPrintImg} alt="A hand with red press on nails" className="w-full h-full object-cover object-left border-soft-black border-[1.5px] md:object-center "/>
          </div>
          <div className="flex flex-col p-2 gap-1 border-soft-black border-[1.5px] border-t-0">
            <h4 className="font-[perandoryCondensed] text-soft-black leading-none sm:text-[1.25rem] ">Animal Print</h4>
            <h5 className="font-[perandoryRegular] text-soft-black leading-none text-[1.125rem] sm:text-[1.5rem]">$40.99</h5>
          </div>
          <button className="w-full bg-burgundy text-off-white font-[perandorySemiCondensed] mt-2  py-1 md:text-[1.125rem] lg:py-1.5">Add to Cart</button>
          
    
        </div>
  )
}

export default FavoriteCard