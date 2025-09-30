import React from 'react'
import logo from '../assets/logo.png'

const Footer = () => {
  return (
    <div className='bg-sky-950 text-amber-50'>
    <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-medium'>
        <div>
            <img src={logo} alt="" className='mb-5 w-36 rounded-b-full'/>
            <p className='w-full md:w-2/3'>Task Manager helps you organize your work and
             personal life efficiently. Create tasks, set due dates, and stay on top 
              your goals with an easy-to-use interface.</p>
        </div>
       
        <div>
        <p className='text-xl font-medium mb-5'>COMPANY</p>
        <ul className='flex flex-col gap-1 text-gray-600'>
            <li>HOME</li>
            <li>ABOUT US</li>
            <li>PRIVACY POLICY</li>
        </ul>
        </div>
        <div >
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+91-8450067972</li>
                <li>Contact@ritikahirwar1020.com</li>
            </ul>
        </div>
    </div>
        <div className='w-full'>
            <hr />
            <p className='py-5 text-sm text-center w-full'>Copyright 2025@ - All Rights Reserved.</p>
        </div>
    </div>
  )
}

export default Footer