import React from 'react'
import animalPrintImg from "../assets/red-nails.png"
const FavoriteCard = () => {
  return (
    <div className=" w-[33%] grid grid-rows-[1fr_auto] shrink-0 ">
          <div className="w-full ">
            <img src={animalPrintImg} alt="A hand with red press on nails" className="w-full h-full object-cover object-left border-soft-black border-[1.5px] md:object-center "/>
          </div>
          <h4 className="font-[perandoryCondensed] text-soft-black  text-[1.125rem] sm:text-[1.5rem] ">Animal Print</h4>
          <h5 className="font-[perandorySemiCondensed] -translate-y-2 sm:text-[1.25rem]">$40 USD</h5>
    
        </div>
  )
}

export default FavoriteCard