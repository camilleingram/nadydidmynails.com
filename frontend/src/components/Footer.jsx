import React from 'react'

const Footer = () => {
  return (
    <footer className=" bg-main-green w-full min-h-[25rem] flex flex-wrap content-evenly  justify-center text-off-white sm:min-h-[20rem] md:min-h-[16rem] md:py-4">
      <div className="flex flex-col items-center gap-4">
        <p className="font-[perandoryRegular] text-center w-[70%] text-[0.875rem] sm:w-[52%]">Be the first to know about exclusive deals and new releases by joining our mailing list</p>
        {/* add action and method attributes */}
        <form name="mailing-list" className="flex flex-col justify-center gap-4 w-[80%] max-w-[21.7rem]  md:flex-row md:gap-0">
          <label for="mailing-email" className="sr-only">Enter your email</label>
          <input type="email" id="mailing-email" placeholder="Email" className="bg-off-white px-2 py-1 font-[perandoryRegular] text-soft-black font-light placeholder:text-soft-black placeholder:opacity-65 shrink-0 md:w-[70%]" />
          <button type="submit" className="bg-burgundy py-1.5 font-[perandorySemiCondensed] text-off-white  text-center md:w-[30%]">Join now</button>
        </form>
      </div>

      <div className="flex flex-col gap-5 w-full ">
        <h3 className="w-[95%] text-center font-[sloop] text-[2.5rem]  md:text-[2.25rem] lg:text-[2rem]">Nadydidmynails</h3>
        <div className=" w-full grid grid-cols-3 gap-y-3 text-center font-[perandorySemiCondensed] text-[0.875rem] sm:flex-nowrap sm:w-[65%] sm:justify-between">
            <p className="w-auto sm:text-nowrap">contact us</p>
            <p className="w-auto sm:text-nowrap">about us</p>
            <p className="w-auto sm:text-nowrap">sizing guide</p>
            <p className="w-auto sm:text-nowrap">privacy policy</p>
            <p className="w-auto sm:text-nowrap">terms of service</p>
            <p className="w-auto sm:text-nowrap">shipping policy</p>
        </div>
        <p className=" w-full text-center font-[perandoryRegular] text-[0.625rem]">&copy; 2026 Nadydidmynails. All rights reserved.</p>
      </div>
        
    </footer>
  )
}

export default Footer