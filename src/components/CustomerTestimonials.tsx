'use client'

import { RefObject, useEffect, useRef, useState } from 'react'

type Testimonial = {
  testimony: string,
  testifier: string,
  position: string
}

const testimonial: Testimonial[] = [
  {testimony: "The knowledge and skill that they have is most impressive and should be experienced by all!", testifier: "Ahmed Umba", position: 'Project Manager'}, 
  {testimony: "I literally experienced their excellence in the area of helping companies stand out", testifier: "Jones Pascal", position: 'Managing Director'}
]

export const Testimonials = () => {
  // fetch or define testimonials
  const [currentActive, setCurrentActive] =  useState<number>(0)
  const ref = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
   
     ref.current = setTimeout(() => {
      setCurrentActive(prev => {
        if(prev >= testimonial.length - 1){
          return prev = 0
        }

       return prev + 1
      })
    }, 8000)

    return () => clearTimeout(ref.current!)
  }, [currentActive])

  const testimonials = testimonial[currentActive]

  const slide = Object.fromEntries(Object.entries(testimonials))

  return (
    <section className="mx-auto !-z-50 py-12 md:!mt-[-140px] !mt-[-220px] !h-auto bg-white w-full">
      <div className="w-fit !mx-auto flex items-center flex-col !pt-[270px] !p-11 bg-no-repeat" style={{backgroundImage: "url('/quotation.svg')", backgroundPosition: "0% 270px", backgroundSize: '30%'}}>
        <div className="flex w-fit items-center !mb-[30px]">
        <h2 className="text-2xl text-[#000000] font-semibold z-50 ">What Our Customers Say</h2>
        <span className="rounded-full !bg-blue-500 !h-[1px] !p-[3px] !mt-3"></span>
        </div>
      {/* Carousel or testimonial cards */}
      <div key={currentActive}>
        <p className="animate-slideIn text-[40px] text-[#333333]/[70%] !font-[100] max-w-[1150px] text-center !mb-[120px]">{slide.testimony}</p>

        <p className="!text-left self-start font-bold text-black animate-bottom">{slide.position}</p>
        <p className="!text-left self-start text-[#333333]/[70%] animate-bottom">{slide.testifier}</p>

        <div className="!w-full !h-[4px] border-b-3 border-gray-300 !mt-[40px]"></div>
      </div>
      </div>
    </section>
  )
}
