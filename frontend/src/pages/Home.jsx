
import React, { useRef, useState } from 'react'
import {ArrowRightCircleIcon, ArrowLeftCircleIcon} from "@heroicons/react/24/outline"
import { SquareArrowRight,  SquareArrowLeft} from "lucide-react"
import NavBar from "../components/NavBar.jsx"
import CollectionCard from '../components/CollectionCard.jsx'
import FavoriteCard from '../components/FavoriteCard.jsx'
import MailingList from '../components/MailingList.jsx'
import Footer from "../components/Footer.jsx"


import homeImg from "../assets/nails-holder_.jpeg"


const Home = () => {

  const bgSizeLine = "SMALL MEDIUM LARGE EXTRA-LARGE"
  const [bgSizes, setBgSizes] = useState([bgSizeLine])
  const perfectFitRef = useRef(null)
  const bgSizeTextRef = useRef(null)
  const addtobgSizes = (lines) => {
    for(let i = 1; i < lines ; i++) {
      setBgSizes(Array(lines).fill(bgSizeLine))
    }
  }
  React.useEffect(() => {
    document.fonts.ready.then(() => {
      const perfectHeight = perfectFitRef.current.clientHeight
      const bgTextHeight = bgSizeTextRef.current.clientHeight
      
      const lines = Math.ceil(perfectHeight / bgTextHeight)
      addtobgSizes(lines)
    })
  }, [])

  
  
  return (
   <div className="w-screen h-full overflow-x-clip flex flex-col items-center relative">

    {/* coupon banner */}
    <div className=" py-2 md:py-3 w-full bg-burgundy flex items-center justify-center">
      <h4 className="text-off-white font-[perandoryRegular] text-[0.875rem] ">GET 10% OFF YOUR PURCHASE USE CODE NDMNLAUNCH</h4>
    </div>
    
    <NavBar/>
    
    <section className=" w-full overflow-clip">
      <div className="h-full w-full">
        <img src={homeImg} alt="Nails around a vinyl" className=" w-full aspect-4/3 object-cover object-center"/>
      </div>
    </section>
    
    {/* container of all steps */}
    <div className="py-5 bg-main-green flex items-center justify-center w-full ">
      
      {/* container of pick your set */}
      <div className="w-[80%] flex justify-evenly items-center sm:w-[55%]">
        <div className=" w-[24%] max-w-[5.75rem] bg-off-white rounded-[50%] text-center aspect-square flex justify-center items-center">
          <p className="font-[perandorySemiCondensed] text-main-green text-[3rem]">1</p>
        </div>
        <h3 className="font-[perandoryCondensed] text-off-white text-nowrap text-[2.25rem] sm:text-[2.5rem]">PICK YOUR NEW SET</h3>
      </div>
    </div>

    {/* collection section */}
    <section className="w-full px-2 pt-6 pb-10 flex flex-col gap-8 md:pt-6 md:px-4">

      <div className="flex justify-between">
        <h2 className="font-[sloop] text-[2.25rem] ">Shop by Collection</h2>
        <button className="font-[perandoryCondensed] text-soft-black underline translate-y-7 self-end">Shop all sets</button>

      </div>
      
    
      <div className="flex flex-col gap-6 ">
        <div className="flex gap-1 overflow-x-auto w-full [scrollbar-width:none] [&::-webkit-scrollbar:none] scroll-smooth snap-x snap-mandatory ">
        {/* */}
          <CollectionCard/>
          <CollectionCard/>
          <CollectionCard/>
          <CollectionCard/>
        </div>
        {/* <button className="font-[perandoryRegular] text-soft-black self-center border border-soft-black py-2 w-full ">Shop all </button> */}
      </div>
      
    </section>

    {/* size guide button*/}
    <section className=" w-full  min-h-[17rem] flex flex-col justify-between items-center relative mt-4.5 mb-4 md:min-h-[20rem]" ref={perfectFitRef} id="perfectFit">
      <div className="flex flex-col z-10 h-full">
        {
          bgSizes.map((line, index) => {
            return <p 
            className="font-[perandoryRegular] text-[2rem] text-nowrap leading-none text-soft-black/16 sm:text-[3rem] md:text-[3.75rem]" 
            ref={index === 0 ? bgSizeTextRef : null} key={index}>{line}</p>
          })
        }
      </div>
      <div className=" h-full w-full absolute z-20  flex flex-col items-center justify-center">
        <div className="rounded-full w-[14rem] bg-main-green flex flex-col items-center justify-center gap-2 aspect-square sm:w-[16rem] ">
          <h3 className="font-[perandoryCondensed] text-[3rem] text-center text-off-white w-[80%] leading-none md:">Find your perfect fit</h3>
          <button className="font-[perandoryRegular] text-off-white underline">See our sizing guide</button>
        </div>
        
      </div>
    </section>

    {/*nadys favs */}
    <section className=" w-full px-2 pt-8 pb-12 flex flex-col gap-8 md:px-4">

      <div className="flex justify-between">
        <h2 className="font-[sloop] text-[2.25rem]">Nady's Favorites</h2>
        <button className="font-[perandoryCondensed] text-soft-black self-end translate-y-7 underline">View all</button>
      </div>
      
      
      <div className="w-full min-h-[14rem] flex justify-between ">
        {/*i have to map through the products and map the ones that are favorited */}
        <FavoriteCard/>
        <FavoriteCard/>
        <FavoriteCard/>
        
      </div>
    </section>
    
    <Footer/>
   </div>
  )
}

export default Home

