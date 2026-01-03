'use client'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'

const Aboutus = () => {


  return (
    <section id='features' className=' bg-cover bg-center overflow-hidden'>
      <div className='container mx-auto max-w-7xl px-4 relative z-1'>
        <div className='p-12 bg-grey rounded-3xl'>
          <Image
            src='/images/aboutus/dots.svg'
            width={100}
            height={100}
            alt='dots-image'
            className='absolute bottom-1 -left-20'
          />
          <p className='text-primary text-lg font-bold uppercase text-center'>
            about us
          </p>
          <h2 className='text-center pb-12 text-5xl font-bold capitalize'>Know more about us.</h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16 mt-10'>


            <div
              className='hover:bg-darkmode bg-white rounded-3xl p-8 shadow-xl group'>
              <h5 className='group-hover:text-white mb-5 text-2xl font-bold'>
                Expertise.
              </h5>
              <Image
                src='/images/aboutus/imgOne.svg'
                alt='imgOne'
                width={100}
                height={100}
                className='mb-5'
              />
              <p className='text-lg font-normal text-black group-hover:text-white mb-5'>
                Consulting Services specializes in providing tailored manpower solutions to meet your specific requirements.
              </p>
              <Link
                href='#'
                className='text-18 font-semibold text-primary hover-underline flex items-center'>
                Read more
                <Icon
                  icon='tabler:chevron-right'
                  width='20'
                  height='20'
                />
              </Link>
            </div>

            <div
              className='hover:bg-darkmode bg-white rounded-3xl p-8 shadow-xl group'>
              <h5 className='group-hover:text-white mb-5 text-2xl font-bold'>
                Reliability.
              </h5>
              <Image
                src='/images/aboutus/imgTwo.svg'
                alt='imgTwo'
                width={100}
                height={100}
                className='mb-5'
              />
              <p className='text-lg font-normal text-black group-hover:text-white mb-5'>
                When you partner with RIGHT SOURCE, you can trust that your manpower needs will be met efficiently and effectively.
              </p>
              <Link
                href='#'
                className='text-18 font-semibold text-primary hover-underline flex items-center'>
                Read more
                <Icon
                  icon='tabler:chevron-right'
                  width='20'
                  height='20'
                />
              </Link>
            </div>
        
          <div
              className='hover:bg-darkmode bg-white rounded-3xl p-8 shadow-xl group'>
              <h5 className='group-hover:text-white mb-5 text-2xl font-bold'>
                Flexibility.
              </h5>
              <Image
                src='/images/aboutus/imgThree.svg'
                alt='imgThree'
                width={100}
                height={100}
                className='mb-5'
              />
              <p className='text-lg font-normal text-black group-hover:text-white mb-5'>
                Whether you need temporary staffing solutions or permanent placements, RIGHT SOURCE offers flexible options to meet your needs.
              </p>
              <Link
                href='#'
                className='text-18 font-semibold text-primary hover-underline flex items-center'>
                Read more
                <Icon
                  icon='tabler:chevron-right'
                  width='20'
                  height='20'
                />
              </Link>
            </div>
          <div
              className='hover:bg-darkmode bg-white rounded-3xl p-8 shadow-xl group'>
              <h5 className='group-hover:text-white mb-5 text-2xl font-bold'>
                Cost-effective. 
              </h5>
              <Image
                src='/images/aboutus/imgOne.svg'
                alt='imgOne'
                width={100}
                height={100}
                className='mb-5'
              />
              <p className='text-lg font-normal text-black group-hover:text-white mb-5'>
                Outsourcing your manpower needs to RIGHT SOURCE can help you save on recruitment costs and time.
              </p>
              <Link
                href='#'
                className='text-18 font-semibold text-primary hover-underline flex items-center'>
                Read more
                <Icon
                  icon='tabler:chevron-right'
                  width='20'
                  height='20'
                />
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Aboutus
