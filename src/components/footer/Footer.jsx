import React from 'react'

const Footer = ({cont}) => {
  return (
    <footer className='flex flex-col mt-[150px] bg-[#F5F8FD] py-[50px] px-[50px]'>
      <div className="flex justify-around">
        {cont.map((cart,index) => {
        return <div className="flex flex-col gap-[20px] items-start" key={index}>
          <h3 className='text-[26px] font-extrabold'>{cart.title}</h3>
          <ul className='flex flex-col gap-[10px] items-start'>
            {cart.links.map((link,index) => {
              return <li  key={index}>
                <a className='text-[16px] font-semibold font-mono' href="#">{link}</a>
              </li>
            })}
          </ul>
        </div>
      })}
      </div>
      <div className="w-[100%] h-[15px] mt-[50px] rounded-4xl bg-[#FFD40D]"></div>
      <div className="flex p-[20px] items-center justify-center w-[100%]">
        <p className='font-mono font-extrabold text-center'>© 2025 TesteNest | All shawonetc3 Themes</p>
      </div>
    </footer>
  )
}

export default Footer
