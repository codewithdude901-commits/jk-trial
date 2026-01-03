'use client'
import Image from 'next/image'

const Dedicated = () => {
  return (
    <section className='relative bg-cover bg-center overflow-hidden'>
      <div className='container mx-auto max-w-7xl px-4'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-5'>
          <Image
            src='/images/dedicated/spiral.svg'
            height={272}
            width={686}
            alt='spiral-design'
            className='absolute left-0 top-0 hidden lg:block -z-10'
          />
          {/* Left Column */}
          <div className='col-span-12 lg:col-span-6 justify-self-center'>
            <Image
              src='/images/dedicated/texture.jpg'
              alt='man-icon'
              width={416}
              height={530}
              className='mx-auto md:mx-0 rounded-2xl'
            />
          </div>

          {/* Right Column */}
          <div className='col-span-12 lg:col-span-6'>
            <div className='relative'>
              <Image
                src='/images/dedicated/comma.svg'
                alt='comma-image'
                width={200}
                height={106}
                className='absolute -top-16 -left-32 hidden lg:block'
              />
            </div>
            <h2 className='text-center text-5xl lg:text-6xl font-bold -mr-1 lg:text-start lg:leading-18 leading-14 capitalize'>
              “Dedicated to help people’s manpower needs.”
            </h2>
            <p className='text-lg font-normal text-black mt-5 text-center lg:text-start'>
              I am pleased to share that RIGHT SOURCE has expanded its Consultancy Services to offer specialized solutions in Human resources and
manpower on a global scale. Our team is dedicated to providing innovative and tailored strategies to meet the evolving needs of
organizations worldwide.
            </p>
            <h5 className='mt-12 lg:pl-32 relative lg:before:block before:hidden before:absolute before:bg-black before:h-0.5 before:w-24 before:left-0 before:bottom-1/2 text-center lg:text-start'>
              Jayakumar, Chairman
            </h5>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Dedicated
