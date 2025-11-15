import React from 'react'

function Fourth() {
  return (
    <>
    <div className='mt-10 h-[300px] flex items-center justify-center'>
        <div className='w-80 p-6 bg-white rounded-xl shadow'>
            <input className='border p-2 w-full rounded mb-3' placeholder='Enter your input'></input>
            <button className='bg-gray-600 text-white w-full py-2 rounded hover:bg-gray-700'>Submit</button>
        </div>
    </div>
    </>
  )
}

export default Fourth