import React from 'react'
import grungeImg from "../assets/junknstuff-grunge.jpeg"

const CollectionCard = () => {
  return (
    <div className="overflow-clip w-[45%] grid grid-rows-[1fr_auto] items-between shrink-0 md:w-[28%]">
      <div className="w-full aspect-[3/4]">
        <img src={grungeImg} alt="A hand with red press on nails" className="w-full h-full  border-soft-black border-[1.5px] object-cover"/>
      </div>
      <h6 className="font-[perandoryCondensed] text-soft-black  text-[1.125rem] sm:text-[1.5rem] ">Animal Print</h6>

    </div>
  )
}

export default CollectionCard