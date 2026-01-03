// 'use client'
// import Image from 'next/image'

// import { Card, CardContent } from "@/components/ui/card"
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel"

// const Work = () => {


//   return (
//     <section
//       id='Team'
//       className="relative dark:bg-darkmode py-4 bg-cover bg-center overflow-hidden before:absolute before:w-full before:h-full before:bg-[url('/images/wework/elipse.svg')] before:bg-no-repeat before:bg-center after:absolute after:w-1/3 after:h-1/3 after:bg-[url('/images/wework/vector.svg')] after:bg-no-repeat after:top-28 after:-right-12 after:-z-10">
//       <div className='container mx-auto max-w-7xl px-4'>
//         <div className='text-center overflow-hidden'>
//           <h3 className='text-black my-5'>
//             We work in several verticals.
//           </h3>
//         </div>
//       </div>

//       <Carousel className="w-full container mx-auto max-w-7xl px-4">
//         <CarouselContent>

//           <Carousel>
//             <CarouselContent>
//               <CarouselItem className="basis-1/3">
//                 <div className="p-1">
//                   <Card>
//                     <CardContent className="flex aspect-square items-center justify-center p-6">

//                       <div className='bg-white dark:bg-darkHeroBg m-3 py-14 my-10 text-center shadow-xl rounded-3xl'>
//                         <div className='relative'>
//                           <Image
//                             src='/images/wework/avatar.svg'
//                             alt='gaby'
//                             width={182}
//                             height={182}
//                             className='inline-block m-auto'
//                           />
//                           <div className='absolute right-16 bottom-0 bg-white shadow-linckedin p-5 rounded-full'>
//                             <Image
//                               src={'/images/wework/linkedin.svg'}
//                               alt='greenbg'
//                               width={30}
//                               height={30}
//                               className='inline-block'
//                             />
//                           </div>
//                         </div>
//                         <h6 className='text-xl text-black dark:text-white font-bold pt-14'>
//                           Gaby
//                         </h6>
//                         <p className='text-base dark:text-white font-normal pt-4 pb-2'>
//                           Marketing
//                         </p>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </CarouselItem>
//               <CarouselItem className="basis-1/3">
//                 <div className="p-1">
//                   <Card>
//                     <CardContent className="flex aspect-square items-center justify-center p-6">

//                       <div className='bg-white dark:bg-darkHeroBg m-3 py-14 my-10 text-center shadow-xl rounded-3xl'>
//                         <div className='relative'>
//                           <Image
//                             src='/images/wework/avatar.svg'
//                             alt='gaby'
//                             width={182}
//                             height={182}
//                             className='inline-block m-auto'
//                           />
//                           <div className='absolute right-16 bottom-0 bg-white shadow-linckedin p-5 rounded-full'>
//                             <Image
//                               src={'/images/wework/linkedin.svg'}
//                               alt='greenbg'
//                               width={30}
//                               height={30}
//                               className='inline-block'
//                             />
//                           </div>
//                         </div>
//                         <h6 className='text-xl text-black dark:text-white font-bold pt-14'>
//                           Gaby
//                         </h6>
//                         <p className='text-base dark:text-white font-normal pt-4 pb-2'>
//                           Marketing
//                         </p>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </CarouselItem>
//               <CarouselItem className="basis-1/3">
//                 <div className="p-1">
//                   <Card>
//                     <CardContent className="flex aspect-square items-center justify-center p-6">

//                       <div className='bg-white dark:bg-darkHeroBg m-3 py-14 my-10 text-center shadow-xl rounded-3xl'>
//                         <div className='relative'>
//                           <Image
//                             src='/images/wework/avatar.svg'
//                             alt='gaby'
//                             width={182}
//                             height={182}
//                             className='inline-block m-auto'
//                           />
//                           <div className='absolute right-16 bottom-0 bg-white shadow-linckedin p-5 rounded-full'>
//                             <Image
//                               src={'/images/wework/linkedin.svg'}
//                               alt='greenbg'
//                               width={30}
//                               height={30}
//                               className='inline-block'
//                             />
//                           </div>
//                         </div>
//                         <h6 className='text-xl text-black dark:text-white font-bold pt-14'>
//                           Gaby
//                         </h6>
//                         <p className='text-base dark:text-white font-normal pt-4 pb-2'>
//                           Marketing
//                         </p>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </CarouselItem>
//               <CarouselItem className="basis-1/3">
//                 <div className="p-1">
//                   <Card>
//                     <CardContent className="flex aspect-square items-center justify-center p-6">

//                       <div className='bg-white dark:bg-darkHeroBg m-3 py-14 my-10 text-center shadow-xl rounded-3xl'>
//                         <div className='relative'>
//                           <Image
//                             src='/images/wework/avatar.svg'
//                             alt='gaby'
//                             width={182}
//                             height={182}
//                             className='inline-block m-auto'
//                           />
//                           <div className='absolute right-16 bottom-0 bg-white shadow-linckedin p-5 rounded-full'>
//                             <Image
//                               src={'/images/wework/linkedin.svg'}
//                               alt='greenbg'
//                               width={30}
//                               height={30}
//                               className='inline-block'
//                             />
//                           </div>
//                         </div>
//                         <h6 className='text-xl text-black dark:text-white font-bold pt-14'>
//                           Gaby
//                         </h6>
//                         <p className='text-base dark:text-white font-normal pt-4 pb-2'>
//                           Marketing
//                         </p>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </CarouselItem>
//               <CarouselItem className="basis-1/3">
//                 <div className="p-1">
//                   <Card>
//                     <CardContent className="flex aspect-square items-center justify-center p-6">

//                       <div className='bg-white dark:bg-darkHeroBg m-3 py-14 my-10 text-center shadow-xl rounded-3xl'>
//                         <div className='relative'>
//                           <Image
//                             src='/images/wework/avatar.svg'
//                             alt='gaby'
//                             width={182}
//                             height={182}
//                             className='inline-block m-auto'
//                           />
//                           <div className='absolute right-16 bottom-0 bg-white shadow-linckedin p-5 rounded-full'>
//                             <Image
//                               src={'/images/wework/linkedin.svg'}
//                               alt='greenbg'
//                               width={30}
//                               height={30}
//                               className='inline-block'
//                             />
//                           </div>
//                         </div>
//                         <h6 className='text-xl text-black dark:text-white font-bold pt-14'>
//                           Gaby
//                         </h6>
//                         <p className='text-base dark:text-white font-normal pt-4 pb-2'>
//                           Marketing
//                         </p>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </CarouselItem>
//               <CarouselItem className="basis-1/3">
//                 <div className="p-1">
//                   <Card>
//                     <CardContent className="flex aspect-square items-center justify-center p-6">

//                       <div className='bg-white dark:bg-darkHeroBg m-3 py-14 my-10 text-center shadow-xl rounded-3xl'>
//                         <div className='relative'>
//                           <Image
//                             src='/images/wework/avatar.svg'
//                             alt='gaby'
//                             width={182}
//                             height={182}
//                             className='inline-block m-auto'
//                           />
//                           <div className='absolute right-16 bottom-0 bg-white shadow-linckedin p-5 rounded-full'>
//                             <Image
//                               src={'/images/wework/linkedin.svg'}
//                               alt='greenbg'
//                               width={30}
//                               height={30}
//                               className='inline-block'
//                             />
//                           </div>
//                         </div>
//                         <h6 className='text-xl text-black dark:text-white font-bold pt-14'>
//                           Gaby
//                         </h6>
//                         <p className='text-base dark:text-white font-normal pt-4 pb-2'>
//                           Marketing
//                         </p>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </CarouselItem>
//             </CarouselContent>
//           </Carousel>
//         </CarouselContent>
//         <CarouselPrevious />
//         <CarouselNext />
//       </Carousel>

//     </section>
//   )
// }
// export default Work
