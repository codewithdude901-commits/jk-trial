'use client'
import Image from 'next/image'

const Hero = () => {

  return (
    <section className='relative overflow-hidden z-1' id='hero'>
      <div className='container mx-auto pt-24 max-w-7xl px-4'>
        <div className='grid grid-cols-12 justify-center items-center'>
          <div className='col-span-12 xl:col-span-5 lg:col-span-6 md:col-span-12 sm:col-span-12'>
            <div className='py-2 px-5 bg-primary/15 rounded-2xl w-fit mx-auto lg:mx-0'>
              <p className='text-primary text-lg font-bold uppercase'>Global Management Services</p>
            </div>
            <h1 className=' lg:text-7xl text-6xl font-extrabold mt-10 text-center lg:text-left  capitalize'>
              Working for a Better World through our solutions.
            </h1>
            <button className='bg-primary text-white text-xl font-semibold py-3 px-12 rounded-2xl hover:bg-primary/80 hover:cursor-pointer mt-10 transition-all duration-300 block mx-auto lg:mx-0'>
              Explore Services
            </button>

          </div>
          <div className='xl:col-span-7 lg:col-span-6 lg:block hidden'>
            <Image
              src='/images/hero/banner-image.svg'
              alt='banner image'
              width={600}
              height={600}
              className='w-full'
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
