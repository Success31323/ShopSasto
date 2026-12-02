import React from 'react'

const page = () => {
  return (
    <section className="py-5 bg-white">
        <div className='container flex gap-4'>
            <div className='sidewrapper w-[25%]'>
                <sidebar />
            </div>

            <div className='rightContent w-[75%] bg-gray-400 h-[1000px]'>

            </div>
        </div>

    </section>
  )
}

export default page
