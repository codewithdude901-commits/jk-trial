import React from 'react'
import Image from 'next/image'

const Team = () => {
  return (
    <section className='overflow-x-hidden'>
      <div className='container mx-auto max-w-7xl px-4 relative'>
        <h2 className='text-center max-w-5xl mx-auto text-5xl lg:text-6xl font-bold capitalize leading-[1.1]'>
          Our team belives you deserve only the best.
        </h2>
        <h5 className='text-lg font-normal text-black text-center pt-10 max-w-3xl mx-auto'>
          Our team of experts is dedicated to providing you with the best possible service.
        </h5>
        <div className='grid grid-cols-1 mt-16'>
          <Image
            src='/images/team/team.webp'
            alt='office-image'
            height={684}
            width={1296}
            className='relative z-1 rounded-3xl'
          />
        </div>
      </div>
    </section>
  )
}

export default Team
