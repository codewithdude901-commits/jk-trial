'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Digital = () => {
  return (
    <section className='relative bg-cover bg-center overflow-hidden'>
      <div className='container mx-auto max-w-7xl px-4'>
        <div className="rounded-3xl bg-primary/50 bg-[url('/images/digital/bg.svg')] bg-no-repeat bg-top-right lg:pb-60 pb-32 relative">
          <div className='grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-2'>
            {/* COLUMN-1 */}
            <div className='pt-24 lg:pl-24'>
                <p className='text-lg font-bold uppercase text-center lg:text-start mb-2'>
                Who we are
              </p>
              <h2 className=' mb-8 leading-tight text-center lg:text-start lg:w-full text-5xl lg:text-6xl font-bold capitalize'>
                We are specialists in consulting your business needs.
              </h2>
              <div className='text-center lg:text-start'>
                <Link
                  href='#'
                  className='text-xl font-semibold text-white bg-primary hover:bg-primary/80 py-4 px-12 rounded-2xl'>
                  Get started
                </Link>
              </div>
            </div>
          </div>
          {/* COLUMN-2 */}
          <div className='absolute -bottom-16 -right-20 xl:block hidden'>
            <Image
              src='/images/digital/girldoodle.svg'
              alt='doodle'
              width={815}
              height={691}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
export default Digital
