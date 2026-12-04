
import { BsBag, BsPerson } from "react-icons/bs";


const NavBar = () => {
  return (
    <nav className="py-5 px-4 w-full bg-off-white sticky top-0 z-30  shrink-0 grid grid-cols-[1fr_auto_1fr] justify-center items-center sm:px-8">
        <div className="w-[25%] max-w-[2.5rem] flex flex-col gap-1.5 md:gap-2 lg:hidden">
            <div className="border-[0.75px] border-soft-black "></div>
            <div className="border-[0.75px] border-soft-black "></div>
            <div className="border-[0.75px] border-soft-black  "></div>
        </div>
        <div className="hidden lg:flex lg:w-auto lg:gap-6">
          <p className="font-[perandorySemiCondensed] text-soft-black leading-none ">Home</p>
          <p className="font-[perandorySemiCondensed] text-soft-black leading-none ">Shop</p>
          <p className="font-[perandorySemiCondensed] text-soft-black leading-none ">About</p>
          <p className="font-[perandorySemiCondensed] text-soft-black leading-none ">Contact</p>
        </div>
        <h1 className=" justify-self-center text-soft-black font-[sloop] text-[1.5rem]  md:text-[1.75rem] ">Nadydidmynails</h1>
        <div className="flex gap-3 items-end justify-self-end lg:gap-6" >
          <BsPerson color="var(--color-soft-black)" size={24} title="Account Icon" viewBox="2 2 12 12" style={{stroke: "var(--color-off-white)", strokeWidth:"0.4px"}}  className="hidden lg:block"/>
          <BsBag color= "var(--color-soft-black) "size={26} title="Cart Icon"  style={{stroke: "var(--color-off-white)", strokeWidth:"0.3px"}} />
        </div>
        
    </nav>
  )
}

export default NavBar


