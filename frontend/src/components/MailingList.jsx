import React from 'react'

const MailingList = () => {
  return (
    <section className="w-full min-h-[18rem] flex flex-col justify-evenly items-center  mb-8 md:mb-10">
      <div className="flex flex-col items-center justify-center md:w-[45%] lg:w-full">
        <h3 className="font-[Amoresa] text-soft-black text-[2.25rem] md:text-[2.125rem] lg:text-[2rem]">Be an Early Bird</h3>
        <p className="font-[MerchantCondensed] font-extralight text-center text-soft-black  w-[65%] md:w-[80%] lg:w-full">Be the first to know about exclusive deals and new releases by joining our mailing list</p> 
      </div>
        
      {/* add action and method attributes */}
      <form name="mailing-list" className="flex flex-col justify-center gap-4 w-[70%] max-w-[21.7rem]  lg:flex-row lg:gap-0 lg:max-w-none lg:w-full">
        <label htmlFor="mailing-email" className="sr-only">Enter your email</label>
        <input type="email" id="mailing-email" placeholder="Email" className="bg-off-white px-2 py-2 font-[MerchantCondensed] text-soft-black font-light placeholder:text-burgundy placeholder:opacity-40 shrink-0  lg:w-[75%] lg:rounded-s-md lg:py-2.5" />
        <button type="submit" className="bg-burgundy  border-off-white border py-1.5 font-[MerchantCondensed] text-off-white  text-center font-light">Join now</button>
        </form> 
    </section>
  )
}

export default MailingList