import React from 'react'

function Fifth() {
  return (
    <>
      <div className='flex justify-between items-center px-6 py-4 bg-gray-800 text-white'>
        
        {/* Left Side: Logo */}
        <div className='font-bold text-xl'>
          LOGO TEXT
        </div>

        {/* Right Side: Navigation Links (hidden on mobile) */}
        <div className='hidden md:flex gap-6'>
          <a href="#" className='hover:text-gray-300'>Home</a>
          <a href="#" className='hover:text-gray-300'>About</a>
          <a href="#" className='hover:text-gray-300'>Contact</a>
        </div>

        {/* Mobile Menu Button (only shows on small screens) */}
        <div className='md:hidden'>
          <button className='text-2xl'>
            ☰
          </button>
        </div>

      </div>
    </>
  )
}

export default Fifth
