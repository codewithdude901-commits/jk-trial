'use client'
import React from 'react'
import Link from 'next/link'

const Beliefs = () => {
  return (
    <section id='solutions' className='bg-cover bg-center overflow-hidden'>
      <div className='container mx-auto max-w-7xl px-4'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
          {/* COLUMN-1 */}

          <div className="bg-purple pt-12 px-10 sm:px-24 pb-52 md:pb-70 rounded-3xl bg-[url('/images/beliefs/swirls.svg')] bg-no-repeat bg-bottom-right">
            <p className='text-lg font-normal text-white tracking-widest mb-5 text-center sm:text-start uppercase'>
              Tailored Solutions
            </p>
            <h3 className='text-white mb-5 text-center sm:text-start text-5xl lg:text-6xl font-bold'>
              Personalized{' '}
              <span className='text-white/60'>
                 solutions that cater to your specific requirements.
              </span>
            </h3>
            <p className='text-lg font-normal text-white/75 pt-2 mb-16 text-center sm:text-start'>
              By customizing their services to meet your needs, Right Source ensures that you get the best talent that fits seamlessly into your company culture.
            </p>
            <div className='text-center sm:text-start'>
              <Link
                href='#'
                className='text-xl py-3 px-14 mt-5 font-semibold text-white rounded-2xl  bg-primary border border-primary hover:bg-primary/80 hover:border-primary/80 '>
                Read More
              </Link>
            </div>
          </div>

          {/* COLUMN-2 */}
          <div className=''>
            <div className="bg-[#e9e9e9] pt-12 px-10 sm:px-24 pb-52 md:pb-70 rounded-3xl bg-[url('/images/beliefs/bg.svg')] bg-no-repeat bg-bottom h-full">
              <p className='text-lg font-normal text-primary tracking-widest mb-5 text-center sm:text-start uppercase'>
                Extensive Network
              </p>
              <h3 className='text-black mb-5 text-center sm:text-start text-5xl lg:text-6xl font-bold'>
                <span className='text-primary'>Extensive</span> Network of{' '}
                <span className='text-primary'>talented professionals</span>.
              </h3>
              <p className='pt-2 mb-16 text-center sm:text-start  text-lg font-normal text-black'>
                Our extensive network of talented professionals ensures that you have access to the best talent in the industry.
              </p>
              <div className='text-center sm:text-start'>
                <Link
                  href='#'
                  className='text-xl py-3 px-14 mt-5 font-semibold text-white rounded-2xl  bg-primary border border-primary hover:bg-primary/80 hover:border-primary/80'>
                  Learn more
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Beliefs
